// Angular
import { ChangeDetectorRef, Component, OnInit, ViewEncapsulation, Injector, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
// RxJS
import { Observable, Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
// Store
import { Store } from '@ngrx/store';
import { AppState } from '../../../../core/reducers';
// Auth
import { AuthNoticeService } from '../../../../core/auth';
// Base
import { BaseService } from '../../../../services/base.service';
// APIs
import { AccountController } from '../../../../APIs/AccountController';
import { TwoFactorAuthComponent } from '../two-factor-auth/two-factor-auth.component';


@Component({
  selector: 'kt-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class ResetPasswordComponent extends BaseService implements OnInit {

  @ViewChild(TwoFactorAuthComponent, {static: false}) twoFactorAuthComponent: TwoFactorAuthComponent;
	email: string;

	// Public params
	loading = false;
	isLoggedIn$: Observable<boolean>;
	errors: any = [];
  
  // Public params
  resetPasswordForm: FormGroup;
  token: string;
  
  // Confirm email
  token2: string;
	confirming: boolean = false;
	emailConfirmed: boolean = false;

  passWasReseted: boolean = false;

  private unsubscribe: Subject<any>;

  private returnUrl: any; 

  // Read more: => https://brianflove.com/2016/12/11/anguar-2-unsubscribe-observables/

  /**
   * Component constructor
   *
   * @param authNoticeService: AuthNoticeService
   * @param store: Store<AppState>
   * @param formBuilder: FormBuilder
   * @param cdr
   */
  constructor(
    public injector: Injector,
    private authNoticeService: AuthNoticeService,
    private store: Store<AppState>,
    private formBuilder: FormBuilder,
    private cdr: ChangeDetectorRef,
  ) {
    super(injector);
    this.unsubscribe = new Subject();

    this.activatedRoute.queryParams.subscribe(params => {
		  this.email = params['email'];
      this.token = params['token'];

      if(params['email'] && params['token']) {
        this.authNoticeService.setNotice('Verification was been successful. Please log in to your account', 'success');
      }
      
    });

  }

  /**
   * @ Lifecycle sequences => https://angular.io/guide/lifecycle-hooks
   */

  /**
   * On init
   */
  ngOnInit(): void {
    this.initLoginForm();

    // redirect back to the returnUrl before login
    // this.activatedRoute.queryParams.subscribe(params => {
    //   this.returnUrl = params['returnUrl'] || '/';
    // });
  }

  /**
   * On destroy
   */
  ngOnDestroy(): void {
    this.authNoticeService.setNotice(null);
    this.unsubscribe.next();
    this.unsubscribe.complete();
    this.loading = false;
  }



  /**
   * Form initalization
   * Default params, validators
   */
  initLoginForm() {
    this.resetPasswordForm = this.formBuilder.group({
      password: [null, Validators.compose([
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(100)
      ])
      ],
      password2: [null, Validators.compose([
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(100)
      ])
      ]
    }, {validator: this.passwordConfirming});
  }

  passwordConfirming(c: AbstractControl): { invalid: boolean } {
    if (c.get('password').value !== c.get('password2').value) {
        return {invalid: true};
    }
  }

  /**
   * Form Submit
   */
  async resetPassword() {
    
    const controls = this.resetPasswordForm.controls;
    /** check form */
    if (this.resetPasswordForm.invalid) {
      Object.keys(controls).forEach(controlName =>
        controls[controlName].markAsTouched()
      );
      return;
    }

    this.loading = true;

    let location = await this.httpService.GetLocationInfo();

    const authData = {
      email: this.email,
      token: this.token,
      newPassword: controls['password'].value,
      locationDto: location,
      fromAdmin: true
    };

    this.httpService.POST(AccountController.ResetPassword, authData)
    .subscribe(res => {
      if(res.isPassed) {
        this.passWasReseted = true;
        this.loading = false;
        this.router.navigate(['/auth/login']);
      } else {
        const msg = this.msgAfterCheckTransCode(res.message);
        this.authNoticeService.setNotice(msg, 'danger');
        this.loading = false;
        this._ref.detectChanges();
      }
    }, err => this.OnExceptionError());
    
  }

  /**
   * Checking control validation
   *
   * @param controlName: string => Equals to formControlName
   * @param validationType: string => Equals to valitors name
   */
  isControlHasError(controlName: string, validationType: string): boolean {
    const control = this.resetPasswordForm.controls[controlName];
    if (!control) {
      return false;
    }

    const result = control.hasError(validationType) && (control.dirty || control.touched);
    // const result = control.hasError(validationType) && (this.resetPasswordForm.dirty || this.resetPasswordForm.touched);
    return result;
  }


  async ConfirmEmail() {

		this.confirming = true;

		let location = await this.httpService.GetLocationInfo();
		
		const authData = {
			email: this.email,
			token: this.token2,
			locationDto: location
		};

		this.httpService.POST(AccountController.ConfirmEmailAddress, authData)
		.pipe(takeUntil(this.ngUnsubscribe))
		.subscribe(res => {
				if(res.isPassed) {
					this.confirming = false;
					this.emailConfirmed = true;
					this.authNoticeService.setNotice('Verification was been successful. Please log in to your account', 'success');
					this._ref.detectChanges();
				} else {
          this.OnIsPassedFalse(res.message);
				}
			}, 	err => this.OnExceptionError())
		 
	}

}
