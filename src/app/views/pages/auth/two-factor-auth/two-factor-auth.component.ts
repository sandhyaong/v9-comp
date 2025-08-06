// Angular
import { ChangeDetectorRef, Component, OnDestroy, OnInit, ViewEncapsulation, Injector, Input } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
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

@Component({
  selector: 'kt-two-factor-auth',
  templateUrl: './two-factor-auth.component.html',
})
export class TwoFactorAuthComponent extends BaseService implements OnInit {

	@Input('email') email: string;
	@Input('password') password: string;
	@Input('callingCode') callingCode: string;
	@Input('phoneNumber') phoneNumber: string;
	@Input('use2FaWithEmail') use2FaWithEmail: boolean;
	// Public params
	verifyForm: FormGroup;
	loading = false;
	isLoggedIn$: Observable<boolean>;
	errors: any = [];
	sending: boolean = false;
	codeIsSent: boolean = false;
	errorOnSending: string;
	errorOnVerify: string;
	phoneModalReference: any;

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
		this.activatedRoute.queryParams.subscribe(params => {
			this.returnUrl = params['returnUrl'] || '/';
		});

		this.authNoticeService.setNotice(null, null);

		if(this.use2FaWithEmail) {
			this.sendTwoFactorCodeEmail();
		} else {
			this.sendPhoneVerificationCode();
		}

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
		this.verifyForm = this.formBuilder.group({
			code: [null, Validators.compose([Validators.required, Validators.minLength(4)])],
			useEmergencyCode: [false, Validators.compose([Validators.required])],
		});
	}

	/**
	 * Form Submit
	 */
	async verifyCodeThenLogin() {

		const controls = this.verifyForm.controls;
		/** check form */
		if (this.verifyForm.invalid) {
			Object.keys(controls).forEach(controlName =>
				controls[controlName].markAsTouched()
			);
			return;
		}

		this.loading = true;

		let location = await this.httpService.GetLocationInfo();
		
		const authData = {
			email: this.email,
			password: this.password,
			verificationCode: controls['useEmergencyCode'].value ? null : controls['code'].value,
			emergencyCode: controls['useEmergencyCode'].value ? controls['code'].value : null,
			locationDto: location
		};

		this.httpService.POST(AccountController.VerifyCodeThenLogin, authData)
		.pipe(takeUntil(this.ngUnsubscribe))
		.subscribe(res => {
				if(res.isPassed) {

					this.loading = false;
					
					// check if the user need to change his password
					if(res.data.changePassword) {
						this.router.navigate([`/auth/reset-password/${res.data.email}/${res.data.token}`]);
					} else {
						this.authService.storeUserDate(res.data);
						this.router.navigate(['/auth/select-company']);
					}

				} else {
					this.authNoticeService.setNotice(res.message, 'danger');
					this.loading = false;
					this._ref.detectChanges();
				}
			}, 	err => this.OnExceptionError())
		 
	}


	/**
	 * Checking control validation
	 *
	 * @param controlName: string => Equals to formControlName
	 * @param validationType: string => Equals to valitors name
	 */
	isControlHasError(controlName: string, validationType: string): boolean {
		const control = this.verifyForm.controls[controlName];
		if (!control) {
			return false;
		}

		const result = control.hasError(validationType) && (control.dirty || control.touched);
		// const result = control.hasError(validationType) && (this.loginForm.dirty || this.loginForm.touched);
		return result;
	}

	toggleVerificationMethods() {
		this.verifyForm.controls['useEmergencyCode'].patchValue(!this.verifyForm.value.useEmergencyCode);
		this.verifyForm.controls['code'].patchValue(null);
		this.authNoticeService.setNotice(null, null);
		this._ref.detectChanges();
	}

	formatPhone(): string {
		if(this.callingCode && this.phoneNumber) {
			return this.callingCode + '******'+ this.phoneNumber.slice(this.phoneNumber.length-3, this.phoneNumber.length);
		}
		return null;
	}

	// Send via SMS
	sendPhoneVerificationCode() {

		if (!this.callingCode || !this.phoneNumber) {
			const msg = 'phone is not a valid phone';
			this.authNoticeService.setNotice(msg, 'danger');
			this.loading = false;
			this._ref.detectChanges();
			return;
		}

		this.sending = true;
		this.codeIsSent = false;

		this.httpService.POST(AccountController.SendPhoneVerificationCode, this.callingCode+this.phoneNumber)
		.pipe(takeUntil(this.ngUnsubscribe))
		.subscribe(res => {
			if(res.isPassed) {

				this.sending = false;
				this.codeIsSent = true;
				const msg = "SMS is sent successfully";
				this.OnIsPassedTrue(msg);
				
			} else {
				this.sending = false;
				this.codeIsSent = false;
				this.authNoticeService.setNotice(res.message, 'danger');
				this.loading = false;
				this._ref.detectChanges();
			}
		}, err => this.OnExceptionError());

	}

	// Send via Email
	sendTwoFactorCodeEmail() {

		if (!this.email) {
			const msg = 'Email is not a valid email address';
			this.authNoticeService.setNotice(msg, 'danger');
			this.loading = false;
			this._ref.detectChanges();
			return;
		}

		this.sending = true;
		this.codeIsSent = false;

		this.httpService.POST(AccountController.SendTwoFactorCodeEmail, this.email)
		.pipe(takeUntil(this.ngUnsubscribe))
		.subscribe(res => {
			if(res.isPassed) {

				this.sending = false;
				this.codeIsSent = true;
				const msg = "Email is sent successfully";
				this.OnIsPassedTrue(msg);
				
			} else {
				this.sending = false;
				this.codeIsSent = false;
				this.authNoticeService.setNotice(res.message, 'danger');
				this.loading = false;
				this._ref.detectChanges();
			}
		}, err => this.OnExceptionError());

	}
	
}
