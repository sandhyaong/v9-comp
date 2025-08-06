import { Component, OnInit, Injector } from '@angular/core';
import { BaseService } from '../../../../services/base.service';
import { TicketTypesEnum, TicketStatusesEnum } from '../../../../models/enum/Enums';
import { TicketDto, TicketAttachmentDto } from '../../../../models/support/Ticket';
import { ToolbarService, LinkService, ImageService, HtmlEditorService, TableService } from '@syncfusion/ej2-angular-richtexteditor';
import { takeUntil } from 'rxjs/operators';
// APIs
import { TicketsController } from '../../../../APIs/TicketsController';

@Component({
  selector: 'kt-create-update-ticket',
  templateUrl: './create-update-ticket.component.html',
  styleUrls: ['./create-update-ticket.component.scss'],
  providers: [ToolbarService, LinkService, ImageService, HtmlEditorService, TableService]
})
export class CreateUpdateTicketComponent extends BaseService implements OnInit {

  isUpdate: boolean = false;
  ticketDto: TicketDto = new TicketDto();
  filesUpload: Array<File> = [];
  id: number;

  // load Drp
  ticketTypesEnum = TicketTypesEnum
  ticketStatusesEnum = TicketStatusesEnum

  public tools: object = {
    items: [
           'Bold', 'Italic', 'Underline', 'StrikeThrough', '|',
           'FontName', 'FontSize', 'FontColor', 'BackgroundColor', '|',
           'LowerCase', 'UpperCase', '|', 'Undo', 'Redo', '|',
           'Formats', 'Alignments', '|', 'OrderedList', 'UnorderedList', '|',
           'Indent', 'Outdent', '|', 'CreateLink','CreateTable',
           '|', 'ClearFormat', 'Print', 'SourceCode', '|', 'FullScreen']
   };

  constructor(public injector: Injector) {
    super(injector);

    this.subheaderService.setSubheaderVars({
      addBtnUrl: null,
      addBtnPermission: [],
      title: 'New Ticket',
      objectDetails: null
    });

    if (this.router.url.includes('update')) {
      this.activatedRoute.paramMap.subscribe(params => {
		  this.id = Number(params.get('id'));
        if (this.id) {
          this.loadDataById(this.id);
        }
      });
      this.isUpdate = true;
    }
    
  }

  ngOnInit() {
  }

  toNumber(){
    this.ticketDto.ticketTypeId = +this.ticketDto.ticketTypeId;
  }


  loadDataById(id: number) {
    const url = `?userId=${id}`;
    this.httpService.GET(url)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
        if(res.isPassed) {
          this.setTicketValues();
        } else {
          this.OnIsPassedFalse(res.message);
        }
      }, err => this.OnExceptionError());

  }


  setTicketValues() {

  }
  
  saveFilesToVariable(event) {

    // Check if the image greater than 800K (800000 in bytes)
    let totalSize = 0;
    for(var file of event.target.files)
      totalSize += file.size;

    if(totalSize >= 8000000) {
      const msg = "Media size must be less than or equal 7M";
      this.toastrService.error(msg);
    } else {

      if (event.target.files && event.target.files[0]) {
        var filesAmount = event.target.files.length;
        for (let i = 0; i < filesAmount; i++) {

          this.filesUpload.unshift(event.target.files[i]);

          let attchDto: TicketAttachmentDto = new TicketAttachmentDto();
          attchDto.attachmentName = event.target.files[i].name;
          attchDto.extensionFormat = event.target.files[i].name.substr(event.target.files[i].name.lastIndexOf('.') + 1);
          attchDto.attachmentSize = event.target.files[i].size;
          this.ticketDto.ticketAttachmentDtos.unshift(attchDto);
          this._ref.detectChanges();

        }
      }

    }
  }


  removeFileFromFileList(fileName) {
    this.filesUpload.forEach(file => {

      if(file.name == fileName) {
        const index = this.filesUpload.indexOf(file);
        this.filesUpload.splice(index, 1);
      }

    });
  }

  removeFile(file) {
    const index = this.ticketDto.ticketAttachmentDtos.indexOf(file);

    if(this.ticketDto.ticketAttachmentDtos[index].id && this.ticketDto.ticketAttachmentDtos[index].id > 0) {
      this.ticketDto.ticketAttachmentDtos[index].isDeleted = true;
    } else {
      this.ticketDto.ticketAttachmentDtos.splice(index, 1);
      this.removeFileFromFileList(file.attachmentName);
    }
    this._ref.detectChanges();
  }

  sendData() {

    if(this.ticketDto.ticketInfo == null || !this.ticketDto.ticketInfo.trim()) {
      const msg = this.translate.instant('VALIDATION.TYPE_QUESTION');
      this.toastrService.error(msg);
      return;
    }

    if(this.ticketDto.ticketTypeId == null || this.ticketDto.ticketTypeId == 0) {
      const msg = this.translate.instant('VALIDATION.SELECT_TICKET_TYPE');
      this.toastrService.error(msg);
      return;
    }
    
    this.loading = true;

    if(!this.isUpdate) {

      let formData:FormData = new FormData();
      if(this.filesUpload && this.filesUpload.length > 0) {
        for (let i = 0; i < this.filesUpload.length; i++)
          formData.append('file_upload' + i, this.filesUpload[i], this.filesUpload[i].name);
      }
      formData.append('ticketDto', JSON.stringify(this.ticketDto));

      // create
      this.httpService.POST(TicketsController.CreateTicket, formData, true)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(res => {
          if(res.isPassed) {
            this.loading = false;
            this.router.navigateByUrl('/support/tickets');
          } else {
            this.OnIsPassedFalse(res.message);
          }
        }, err => this.OnExceptionError());

    } else {

      // this.httpService.PUT(UpdateUser_API, null)
      // .subscribe(res => {
      //     if(res.isPassed) {

      //       if(this.imageToUpload) {
      //         this.uploadFiles();
      //       } else {
      //         this.router.navigateByUrl('/demo1/security/users');
      //       }
  
      //     } else {
      //       this.OnIsPassedFalse(res.message);
      //     }
      //   }, err => this.OnExceptionError());

    }

  }


}
