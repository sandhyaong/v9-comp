// Angular
import { ChangeDetectorRef, Component, OnDestroy, OnInit, ViewEncapsulation, Injector, ViewChild } from '@angular/core';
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
import { TwoFactorAuthComponent } from '../two-factor-auth/two-factor-auth.component';

@Component({
	selector: 'kt-login',
	templateUrl: './login.component.html',
	encapsulation: ViewEncapsulation.None
})
export class LoginComponent extends BaseService implements OnInit, OnDestroy {

	@ViewChild(TwoFactorAuthComponent, {static: false}) twoFactorAuthComponent: TwoFactorAuthComponent;
	email: string;
	password: string;
	callingCode: string;
	phoneNumber: string;
	use2FaWithEmail: boolean;

	// Public params
	loginForm: FormGroup;
	loading = false;
	isLoggedIn$: Observable<boolean>;
	errors: any = [];
	redirectTo2Fa: boolean = false;

	// Confirm email
	confirming: boolean = false;
	emailConfirmed: boolean = false;
  token: string;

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
			
			if(this.email && this.token) {
				this.ConfirmEmail();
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
		this.activatedRoute.queryParams.subscribe(params => {
			this.returnUrl = params['returnUrl'] || '/';
		});

		// remove local storage info
		localStorage.removeItem('carnival_user');
    localStorage.removeItem('locationDto');
	}

	/**
	 * On destroy
	 */
	ngOnDestroy(): void {
		this.loading = false;
		this.unsubscribe.next();
		this.unsubscribe.complete();
		this.unsubscribe.unsubscribe();
		this.authNoticeService.setNotice(null);
	}

	/**
	 * Form initalization
	 * Default params, validators
	 */
	initLoginForm() {
		this.loginForm = this.formBuilder.group({
			email: [null, Validators.compose([
				Validators.required,
				Validators.email,
				Validators.minLength(3),
				Validators.maxLength(320) // https://stackoverflow.com/questions/386294/what-is-the-maximum-length-of-a-valid-email-address
			])
			],
			password: [null, Validators.compose([
				Validators.required,
				Validators.minLength(3),
				Validators.maxLength(100)
			])
			]
		});
	}

	/**
	 * Form Submit
	 */
	async submit() {

		const controls = this.loginForm.controls;
		/** check form */
		if (this.loginForm.invalid) {
			Object.keys(controls).forEach(controlName =>
				controls[controlName].markAsTouched()
			);
			return;
		}

		this.loading = true;

		let location = await this.httpService.GetLocationInfo();
		
		const authData = {
			email: controls['email'].value,
			password: controls['password'].value,
			locationDto: location
		};

		this.httpService.POST(AccountController.Login, authData)
		.pipe(takeUntil(this.ngUnsubscribe))
		.subscribe(res => {
				if(res.isPassed) {

					this.loading = false;

					let roles = res.data.userRoles as string[];
					if(roles.includes('PublicUser')) {
						this.authNoticeService.setNotice('You are not authorized', 'danger');
					}
					else {

						// check if the user need to change his password
						if(res.data.changePassword) {
							this.router.navigate([`/auth/reset-password`], {queryParams: {email: res.data.email, token: res.data.token}});
						} else {
	
							if(res.data && res.data.redirectTo2Fa) {
								this.use2FaWithEmail = res.data.use2FaWithEmail;
								this.callingCode = res.data.callingCode;
								this.phoneNumber = res.data.phoneNumber;
								this.email = authData.email;
								this.password = authData.password;
								setTimeout(() => {
									this.redirectTo2Fa = true;
									this._ref.detectChanges();
								});
	
							} else if(!res.data.redirectTo2Fa) {
								this.redirectTo2Fa = false;
								this.authService.storeUserDate(res.data);
								this.permissionsService.loadPermissions(roles);
								this.router.navigate(['/dashboard']);
							}
	
						}
						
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
		const control = this.loginForm.controls[controlName];
		if (!control) {
			return false;
		}

		const result = control.hasError(validationType) && (control.dirty || control.touched);
		// const result = control.hasError(validationType) && (this.loginForm.dirty || this.loginForm.touched);
		return result;
	}



	async ConfirmEmail() {

		this.confirming = true;

		let location = await this.httpService.GetLocationInfo();
		
		const authData = {
			email: this.email,
			token: this.token,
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
