import { Component, OnInit, Injector } from '@angular/core';
import { BaseService } from '../../../../../services/base.service';
import { EventDto } from '../../../../../models/setting/Event';
import { FormGroup, FormBuilder, FormControl, Validators, AbstractControl } from '@angular/forms';
import { takeUntil, map } from 'rxjs/operators';
// APIs
import { EventsController } from '../../../../../APIs/EventsController';
import { EventCategoriesController } from '../../../../../APIs/EventCategoriesController';
import { Observable } from 'rxjs';
import { RichTextEditor, NodeSelection } from '@syncfusion/ej2-angular-richtexteditor';


@Component({
  selector: 'kt-create-update-event',
  templateUrl: './create-update-event.component.html',
  styleUrls: ['./create-update-event.component.scss']
})
export class CreateUpdateEventComponent extends BaseService implements OnInit {
  public path: Object = {
    saveUrl: 'http://localhost:50010/api/Events/Save',
    removeUrl: 'https://aspnetmvc.syncfusion.com/services/api/uploadbox/Remove',
    path: 'http://localhost:50010/Events/'
  };
  public tools: object = {
    items: [
      'Bold', 'Italic', 'Underline', 'StrikeThrough', '|',
      'FontName', 'FontSize', 'FontColor', 'BackgroundColor', '|',
      'LowerCase', 'UpperCase', '|', 'Undo', 'Redo', '|',
      'Formats', 'Alignments', '|', 'OrderedList', 'UnorderedList', '|',
      'Indent', 'Outdent', '|', 'CreateLink', 'Image', 'CreateTable',
      '|', 'ClearFormat', 'Print', 'SourceCode', '|', 'FullScreen']
  };

  isUpdate: boolean = false;
  eventId: number;
  loadingEvent: boolean = false;
  eventDto: EventDto = new EventDto();
  objectForm: FormGroup;
  imageToUpload: File;
  eventCategories$: Observable<any[]>;
  // date validation
  minDate = new Date(1900, 0, 1);
  maxDate = new Date();
  
  constructor(public injector: Injector, private formBuilder: FormBuilder) {
    super(injector);

    if (this.router.url.includes('update')) {
      this.isUpdate = true;
      this.activatedRoute.paramMap.subscribe(params => {
        this.eventId = Number(params.get('eventId'));
        this.loadDataById(this.eventId);
      });
    }
    else if (this.router.url.includes('create')) {
      this.subheaderService.setSubheaderVars({
        addBtnUrl: null,
        addBtnPermission: [],
        title: 'New Event',
        objectDetails: null
      });
    }

  }

  ngOnInit() {

    this.loadEventCategories();

    this.objectForm = this.formBuilder.group({
      eventCategoryId: new FormControl(null, [Validators.required]),
      name: new FormControl(null, [Validators.required, Validators.maxLength(100)]),
      isActive: new FormControl(true, [Validators.required]),
      eventDate: new FormControl(null, [Validators.required]),
    });

  }

  loadEventCategories() {
    this.eventCategories$ = this.httpService.GET(EventCategoriesController.GetAllEventCategoriesAsDrp).pipe(map((res:any)=> res.data));
  }

  loadDataById(id: number) {
    this.loadingEvent = true;
    const url = EventsController.GetEventDetails + `?eventId=${id}`;
    this.httpService.GET(url)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(res => {
        if (res.isPassed) {

          this.eventDto = res.data;
          this.loadingEvent = false;
          this.setFormValue();

          this.subheaderService.setSubheaderVars({
            addBtnUrl: null,
            addBtnPermission: [],
            title: 'Edit Event',
            objectDetails: { name: `${this.eventDto.name}`, logoPath: null }
          });

        } else {
          this.OnIsPassedFalse(res.message);
        }
      }, err => this.OnExceptionError());

  }

  setFormValue() {
    this.objectForm.controls["eventCategoryId"].patchValue(this.eventDto.eventCategoryId);
    this.objectForm.controls["name"].patchValue(this.eventDto.name);
    this.objectForm.controls["isActive"].patchValue(this.eventDto.isActive);
    this.objectForm.controls["eventDate"].patchValue(this.eventDto.eventDate);
    this._ref.detectChanges();
  }

  isControlHasError(controlName: string, validationType: string): boolean {

    const control = this.objectForm.controls[controlName];

    if (!control) {
      return false;
    }

    const result = control.hasError(validationType) && (control.dirty || control.touched);
    // const result = control.hasError(validationType) && (this.loginForm.dirty || this.loginForm.touched);
    return result;
  }

  validator(control: string): boolean {
    const form_field = this.objectForm.get(control);
    if (!form_field.validator) {
      return false;
    }

    const validator = form_field.validator({} as AbstractControl);
    if (validator && validator.required) {
      return true;
    }
    return false;
  }

  previewImage(e, imageTag) {

    // Check if the image greater than 800K (800000 in bytes)
    if(e.target.files[0].size >= 800000) {
      const msg = this.translate.instant('VALIDATION.MEDIA_SIZE');
     this.toastrService.error(msg);
    } else {

      this.imageToUpload = e.target.files[0];
          
      var reader = new FileReader();
      reader.onloadend = () => {
        imageTag.src = reader.result;
      }
  
      reader.readAsDataURL(this.imageToUpload);
    }

  }

  submitForm() {

    if (!this.objectForm.value.eventCategoryId) {
      this.toastrService.error('Choose event category first');
      return;
    }

    const controls = this.objectForm.controls;
    /** check form */
    if (this.objectForm.invalid) {
      Object.keys(controls).forEach(controlName =>
        controls[controlName].markAsTouched()
      );
      return;
    }


    this.loading = true;

    this.eventDto.eventCategoryId = this.objectForm.value.eventCategoryId;
    this.eventDto.name = this.objectForm.value.name;
    this.eventDto.isActive = this.objectForm.value.isActive;
    this.eventDto.eventDate = this.objectForm.value.eventDate;

    let formData: FormData = new FormData();
    if (this.imageToUpload) {
      formData.append('file_upload', this.imageToUpload, this.imageToUpload.name);
    }
    formData.append('eventDto', JSON.stringify(this.eventDto));

    if (this.isUpdate) {

      this.httpService.PUT(EventsController.UpdateEvent, formData, true)
        .pipe(takeUntil(this.ngUnsubscribe))
        .subscribe(res => {

          if (res.isPassed) {
            this.router.navigate(['/management/events']);
          } else {
            this.OnIsPassedFalse(res.message);
          }

        }, err => this.OnExceptionError());

    } else {

      this.eventDto.id = 0;

      this.httpService.POST(EventsController.CreateEvent, formData, true)
        .pipe(takeUntil(this.ngUnsubscribe))
        .subscribe(res => {

          if (res.isPassed) {
            this.router.navigate(['/management/events']);
          } else {
            this.OnIsPassedFalse(res.message);
          }

        }, err => this.OnExceptionError());

    }

  }

  // Lookup
  onEventCategoryNotify(message: string): void {
    this.modalService.dismissAll();
    this.loadEventCategories();
  }


  public onToolbarClick(e, rte: RichTextEditor) { 
    if(rte.imageModule.dialogObj) { 
        let selection: NodeSelection = new NodeSelection(); 
        let range = selection.getRange(rte.contentModule.getDocument()); 
        let save: NodeSelection = selection.save(range, rte.contentModule.getDocument()); 
        let selectParent: Node[] = selection.getParentNodeCollection(range); 
        rte.imageModule.uploadObj.success = function(e: any){ 
        var url = rte.insertImageSettings.path + e.e.currentTarget.statusText; 
          var altText = e.e.currentTarget.statusText; 
          (rte.imageModule as any).uploadUrl  = { url: url, selection: save, altText: altText, selectParent: selectParent}; 
        } 
    } 
  } 

}
