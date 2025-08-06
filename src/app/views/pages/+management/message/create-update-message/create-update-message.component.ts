import { Component, OnInit, Injector } from '@angular/core';
import { BaseService } from '../../../../../services/base.service';
import { MessageDto, UserMessageDto } from '../../../../../models/setting/Message';
import { FormGroup, FormBuilder, FormControl, Validators, AbstractControl } from '@angular/forms';
import { takeUntil, map } from 'rxjs/operators';
// APIs
import { MessagesController } from '../../../../../APIs/MessagesController';
import { Observable } from 'rxjs';
import { UsersController } from '../../../../../APIs/UsersController';

@Component({
  selector: 'kt-create-update-message',
  templateUrl: './create-update-message.component.html',
  styleUrls: ['./create-update-message.component.scss']
})
export class CreateUpdateMessageComponent extends BaseService implements OnInit {

  public tools: object = {
    items: [
           'Bold', 'Italic', 'Underline', 'StrikeThrough', '|',
           'FontName', 'FontSize', 'FontColor', 'BackgroundColor', '|',
           'LowerCase', 'UpperCase', '|', 'Undo', 'Redo', '|',
           'Formats', 'Alignments', '|', 'OrderedList', 'UnorderedList', '|',
           'Indent', 'Outdent', '|', 'CreateLink','CreateTable',
           '|', 'ClearFormat', 'Print', 'SourceCode', '|', 'FullScreen']
   };

  isUpdate: boolean = false;
  messageId: number;
  loadingMessage: boolean = false;
  messageDto: MessageDto = new MessageDto();
  objectForm: FormGroup;
  users$: Observable<any[]>;

  constructor(public injector: Injector, private formBuilder: FormBuilder) {
    super(injector);

    if (this.router.url.includes('update')) {
      this.isUpdate = true;
      this.activatedRoute.paramMap.subscribe(params => {
        this.messageId = Number(params.get('messageId'));
        this.loadDataById(this.messageId);
      });
    }
    else if (this.router.url.includes('create')) {
      this.subheaderService.setSubheaderVars({
        addBtnUrl: null,
        addBtnPermission: [],
        title: 'New Message',
        objectDetails: null
      });
    }

  }

  ngOnInit() {

    this.loadUsers();

    this.objectForm = this.formBuilder.group({
      header: new FormControl(null, [Validators.required, Validators.maxLength(100)]),
      toAllUsers: new FormControl(true, [Validators.required]),
      userIds: new FormControl(null, []),
    });

    this.objectForm.controls['toAllUsers'].valueChanges
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(toAllUsers => {
      if (!toAllUsers) {
        this.objectForm.controls['userIds'].setValidators([Validators.required]);
      } else {
        this.objectForm.controls['userIds'].setValidators(null);
      }
      this.objectForm.controls['userIds'].patchValue(null);
      this.objectForm.controls['userIds'].updateValueAndValidity();
    });

  }

  loadUsers() {
    this.users$ = this.httpService.GET(UsersController.Users_Drp).pipe(map((res:any)=> res.data));
  }
  
  loadDataById(id: number) {
    this.loadingMessage = true;
    const url = MessagesController.GetMessageDetails + `?messageId=${id}`;
    this.httpService.GET(url)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
        if(res.isPassed) {
          
          this.messageDto = res.data;
          this.loadingMessage = false;
          this.setFormValue();

          this.subheaderService.setSubheaderVars({
            addBtnUrl: null,
            addBtnPermission: [],
            title: 'Edit Message',
            objectDetails: {name: `${this.messageDto.header}`, logoPath: null}
          });

        } else {
          this.OnIsPassedFalse(res.message);
        }
      }, err => this.OnExceptionError());

  }

  setFormValue() {
    this.objectForm.controls["header"].patchValue(this.messageDto.header);
    this.objectForm.controls["toAllUsers"].patchValue(this.messageDto.toAllUsers);

    let userIds = this.messageDto.userMessageDtos.map(x => x.userId);
    this.objectForm.controls["userIds"].patchValue(userIds);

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
  
  submitForm() {

    if(!this.messageDto.description) {
      this.toastrService.error('Description is required');
      return;
    }

    let users = this.objectForm.value.userIds as string[];
    if (!this.objectForm.value.toAllUsers) {
      if((users && users.length == 0) || !users) {
        this.toastrService.error('Select users first');
        return;
      }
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

    this.messageDto.header    = this.objectForm.value.header;
    this.messageDto.toAllUsers    = this.objectForm.value.toAllUsers;

    // Users
    if(!this.objectForm.value.toAllUsers && this.objectForm.value.userIds) {
      let customersIds = this.objectForm.value.userIds as string[];
      this.messageDto.userMessageDtos = customersIds.map(x => {
        let val: UserMessageDto = new UserMessageDto();
        val.messageId = this.messageDto.id;
        val.userId = Number(x);
        return val;
      });
    }

    if(this.isUpdate) {

      this.httpService.PUT(MessagesController.UpdateMessage, this.messageDto)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(res => {
        
        if(res.isPassed) {
          this.router.navigate(['/management/messages']);
        } else {
          this.OnIsPassedFalse(res.message);
        }

      }, err => this.OnExceptionError());

    } else {

      this.messageDto.id = 0;

      this.httpService.POST(MessagesController.CreateMessage, this.messageDto)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(res => {
        
        if(res.isPassed) {
          this.router.navigate(['/management/messages']);
        } else {
          this.OnIsPassedFalse(res.message);
        }

      }, err => this.OnExceptionError());

    }

  }

}
