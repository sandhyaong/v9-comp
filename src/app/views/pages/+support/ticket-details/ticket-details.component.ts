import { Component, OnInit, Injector } from '@angular/core';
import { BaseService } from '../../../../services/base.service';
import { TicketTypesEnum, TicketStatusesEnum } from '../../../../models/enum/Enums';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { TicketReplyDto, TicketReplyAttachmentDto } from '../../../../models/support/TicketReply';
import { TicketDto } from '../../../../models/support/Ticket';
import { ToolbarService, LinkService, ImageService, HtmlEditorService, TableService } from '@syncfusion/ej2-angular-richtexteditor';
import { takeUntil } from 'rxjs/operators';
// APIs
import { TicketsController } from '../../../../APIs/TicketsController';

@Component({
  selector: 'kt-ticket-details',
  templateUrl: './ticket-details.component.html',
  styleUrls: ['./ticket-details.component.scss'],
  providers: [ToolbarService, LinkService, ImageService, HtmlEditorService, TableService]
})
export class TicketDetailsComponent extends BaseService implements OnInit {

  filesUpload: Array<File> = [];
  id: number;
  ticketDto: TicketDto = new TicketDto();
  ticketReplyDto: TicketReplyDto = new TicketReplyDto();
  replies: any[] = [];
  loadingTicket: boolean = false;
  clickedReply: any;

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
  // public tools: object = {
  //   items: [
  //          'Bold', 'Italic', 'Underline', 'StrikeThrough', '|',
  //          'FontName', 'FontSize', 'FontColor', 'BackgroundColor', '|',
  //          'LowerCase', 'UpperCase', '|', 'Undo', 'Redo', '|',
  //          'Formats', 'Alignments', '|', 'OrderedList', 'UnorderedList', '|',
  //          'Indent', 'Outdent', '|', 'CreateLink','CreateTable',
  //          'Image', '|', 'ClearFormat', 'Print', 'SourceCode', '|', 'FullScreen']
  //  };

  constructor(public injector: Injector) {
    super(injector);

    this.subheaderService.setSubheaderVars({
      addBtnUrl: null,
      addBtnPermission: [],
      title: this.translate.instant('SUBHEADERS.TICKET_DETAILS'),
      objectDetails: null
    });

    if (this.router.url.includes('details')) {
      this.activatedRoute.paramMap.subscribe(params => {
        this.id = Number(params.get('id'));
        this.loadDataById(this.id);
        this.loadTicketReplies(this.id);
      });
    }
    
  }

  ngOnInit() {
  }


  loadDataById(id: number) {
    this.loadingTicket = true;
    const url = TicketsController.TicketDetails + `?ticketId=${id}`;
    this.httpService.GET(url)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
        if(res.isPassed) {
          this.ticketDto = res.data;
          this.loadingTicket = false;

          this.subheaderService.setSubheaderVars({
            addBtnUrl: null,
            addBtnPermission: [],
            title: this.translate.instant('SUBHEADERS.TICKET_DETAILS'),
            objectDetails: {name: String(this.ticketDto.refNumber), logoPath: null}
          });


          this._ref.detectChanges();
        } else {
          this.OnIsPassedFalse(res.message);
        }
      }, err => this.OnExceptionError());

  }

  loadTicketReplies(id: number) {
    this.loading = true;
    const url = TicketsController.GetTicketReplies + `?ticketId=${id}`;
    this.httpService.GET(url)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
        if(res.isPassed) {
          this.replies = res.data.list;
          this.loading = false;
          console.log(this.replies);
          this._ref.detectChanges();
        } else {
          this.OnIsPassedFalse(res.message);
        }
      }, err => this.OnExceptionError());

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

          let attchDto: TicketReplyAttachmentDto = new TicketReplyAttachmentDto();
          attchDto.attachmentName = event.target.files[i].name;
          attchDto.extensionFormat = event.target.files[i].name.substr(event.target.files[i].name.lastIndexOf('.') + 1);
          attchDto.attachmentSize = event.target.files[i].size;
          this.ticketReplyDto.ticketReplyAttachmentDtos.unshift(attchDto);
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
    const index = this.ticketReplyDto.ticketReplyAttachmentDtos.indexOf(file);

    if(this.ticketReplyDto.ticketReplyAttachmentDtos[index].id && this.ticketReplyDto.ticketReplyAttachmentDtos[index].id > 0) {
      this.ticketReplyDto.ticketReplyAttachmentDtos[index].isDeleted = true;
    } else {
      this.ticketReplyDto.ticketReplyAttachmentDtos.splice(index, 1);
      this.removeFileFromFileList(file.attachmentName);
    }
    this._ref.detectChanges();
  }


  resetForm() {
    this.filesUpload = [];
    this.ticketReplyDto.replyInfo = null;
    this.ticketReplyDto.ticketReplyAttachmentDtos = [];
    this._ref.detectChanges();
  }

  async sendData() {

    if(this.ticketReplyDto.replyInfo == null || this.ticketReplyDto.replyInfo.trim() == '') {
      const msg = this.translate.instant('VALIDATION.TYPE_REPLY');
      this.toastrService.error(msg);
      return; 
    }

    
    this.loading = true;

    this.ticketReplyDto.ticketId = this.id;
    let formData:FormData = new FormData();

    if(this.filesUpload && this.filesUpload.length > 0) {

      for (let i = 0; i < this.filesUpload.length; i++)
        formData.append('file_upload' + i, this.filesUpload[i], this.filesUpload[i].name);
    }

    formData.append('ticketReplyDto', JSON.stringify(this.ticketReplyDto));

    // create
    this.httpService.POST(TicketsController.CreateTicketReply, formData, true)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
        if(res.isPassed) {
          this.loading = false;
          this.loadTicketReplies(this.id);
          this.loadDataById(this.id);
          this.resetForm();
        } else {
          this.OnIsPassedFalse(res.message);
        }
      }, err => this.OnExceptionError());

  }

  getRibbonClass(statusId): string {
    let className: string;

    if(statusId == this.ticketStatusesEnum.Open)
      className = "danger";
    if(statusId == this.ticketStatusesEnum.Reviewed)
      className = "info";
    if(statusId == this.ticketStatusesEnum.Closed)
      className = "success";

    return className;
  }

  closeTicket() {

    if(!this.ticketDto) {
      const msg  = this.translate.instant('VALIDATION.SELECT_TICKET');
     this.toastrService.error(msg);
      return;
    }

    this.loading = true;
    const url = TicketsController.CloseTicket + `?ticketId=${this.ticketDto.id}`;
    this.httpService.PUT(url)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
      if(res.isPassed) {
        this.loading = false;
        this.modalService.dismissAll();
        this.loadDataById(this.id);
      } else {
        this.OnIsPassedFalse(String(res.message));
      }
    }, err => this.OnExceptionError());

  }

}
