import { Component, OnInit, Injector, Input } from '@angular/core';
import { BaseService } from '../../services/base.service';
import { UserDto } from '../../models/security/User';
import { ApplicationRolesEnum } from '../../models/enum/Enums';
import { FormGroup, FormBuilder, FormControl, Validators, AbstractControl } from '@angular/forms';
import { takeUntil, map } from 'rxjs/operators';
// APIs
import { UsersController } from '../../APIs/UsersController';
import { LookupController } from '../../APIs/LookupController';


@Component({
  selector: 'kt-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.scss']
})
export class UserComponent extends BaseService implements OnInit {

  @Input('userId') userId: number;
  @Input('isUpdate') isUpdate: boolean = false;
  loadingUser: boolean = false;
  userDto: UserDto = new UserDto();
  imageToUpload: File;
  roles: any[];
  userForm: FormGroup;
  // load Drp
  callingCodes: any[] = [];
  applicationRolesEnum = ApplicationRolesEnum;

  constructor(public injector: Injector, private formBuilder: FormBuilder) {
    super(injector);
  }

  ngOnInit() {

    this.userForm = this.formBuilder.group({
      firstName: new FormControl(null, [Validators.required, Validators.maxLength(30)]),
      lastName: new FormControl(null, [Validators.required, Validators.maxLength(30)]),
      email: new FormControl(null, [Validators.required, Validators.email, Validators.maxLength(320)]),
      phoneNumber: new FormControl(null, [Validators.required, Validators.minLength(5), Validators.maxLength(15), Validators.pattern("^[0-9]*$")]),
      callingCode: new FormControl(null, [Validators.required]),
      address: new FormControl(null, [Validators.required, Validators.maxLength(200)]),
      isActive: new FormControl(true, [Validators.required]),
      roleId: new FormControl(null, [Validators.required]),
      countryId: new FormControl(null, [Validators.required]),
      gender: new FormControl('Male', [Validators.required]),
    });

    this.userForm.controls['countryId'].valueChanges
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(countryId => {
      if(countryId) {
        let country = this.callingCodes.find(x => x.id == countryId);
        if(country) {
          this.userForm.controls['callingCode'].patchValue(country.callingCode);
        }
      }
    });


    this.loadCountriesCallingCodes();

    if (this.userId && this.isUpdate) {
      this.loadDataById(this.userId);
    }
  }


  loadCountriesCallingCodes() {
    this.httpService.GET(LookupController.CountriesCallingCodesDropDown)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
      if (res.isPassed) {
        this.callingCodes = res.data;
      } else {
        this.OnIsPassedFalse(res.message);
      }
    }, err => this.OnExceptionError());
  }


  /**
   * load order details in case you are in update or view mode
   * @param id 
   */
  loadDataById(id: number) {
    this.loadingUser = true;
    const url = UsersController.GetUser + `?userId=${id}`;
    this.httpService.GET(url)
    .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(res => {
        if (res.isPassed) {

          this.userDto = res.data;
          this.loadingUser = false;
          this.setFormValue();

          this.subheaderService.setSubheaderVars({
            addBtnUrl: null,
            addBtnPermission: [],
            title: 'Update User',
            objectDetails: { name: `${this.userDto.firstName} ${this.userDto.lastName}`, logoPath: null }
          });

        } else {
          this.OnIsPassedFalse(res.message);
        }
      }, err => this.OnExceptionError());

  }


  setFormValue() {
    this.userForm.controls["firstName"].patchValue(this.userDto.firstName);
    this.userForm.controls["lastName"].patchValue(this.userDto.lastName);
    this.userForm.controls["email"].patchValue(this.userDto.email);
    this.userForm.controls["phoneNumber"].patchValue(this.userDto.phoneNumber);
    this.userForm.controls["callingCode"].patchValue(this.userDto.callingCode);
    this.userForm.controls["address"].patchValue(this.userDto.address);
    this.userForm.controls["isActive"].patchValue(this.userDto.isActive);
    this.userForm.controls["roleId"].patchValue(String(this.userDto.roleId));
    this.userForm.controls["gender"].patchValue(this.userDto.gender);
    this.userForm.controls["countryId"].patchValue(this.userDto.countryId);
    this._ref.detectChanges();
  }

  validate(): { isPassed: boolean, message: string } {


    if (!this.userForm.getRawValue().roleId) {
      const msg = this.translate.instant('VALIDATION.SELECT_ROLE');
      return {
        isPassed: false,
        message: msg
      };
    }
    if (!this.userForm.value.countryId) {
      const msg = 'Choose country first';
      return {
        isPassed: false,
        message: msg
      };
    }
    if (!this.userForm.value.callingCode) {
      const msg = 'Choose calling code first';
      return {
        isPassed: false,
        message: msg
      };
    }

    const controls = this.userForm.controls;
    /** check form */
    if (this.userForm.invalid) {
      Object.keys(controls).forEach(controlName =>
        controls[controlName].markAsTouched()
      );
      return {
        isPassed: false,
        message: 'Fill required fields'
      };
    }

    this.userDto.firstName = this.userForm.value.firstName;
    this.userDto.lastName = this.userForm.value.lastName;
    this.userDto.email = this.userForm.value.email;
    this.userDto.phoneNumber = this.userForm.value.phoneNumber;
    this.userDto.callingCode = this.userForm.value.callingCode;
    this.userDto.address = this.userForm.value.address;
    this.userDto.isActive = this.userForm.value.isActive;
    this.userDto.roleId = this.userForm.value.roleId;
    this.userDto.countryId = this.userForm.value.countryId;
    this.userDto.gender = this.userForm.value.gender;

    return {
      isPassed: true,
      message: 'Ok'
    };

  }


  previewImage(e, imageTag) {

    // Check if the image greater than 800K (800000 in bytes)
    if (e.target.files[0].size >= 800000) {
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


  /**
	 * Checking control validation
	 *
	 * @param controlName: string => Equals to formControlName
	 * @param validationType: string => Equals to valitors name
	 */
  isControlHasError(controlName: string, validationType: string): boolean {

    const control = this.userForm.controls[controlName];

    if (!control) {
      return false;
    }

    const result = control.hasError(validationType) && (control.dirty || control.touched);
    // const result = control.hasError(validationType) && (this.loginForm.dirty || this.loginForm.touched);
    return result;
  }

  validator(control: string): boolean {
    const form_field = this.userForm.get(control);
    if (!form_field.validator) {
      return false;
    }

    const validator = form_field.validator({} as AbstractControl);
    if (validator && validator.required) {
      return true;
    }
    return false;
  }

}
