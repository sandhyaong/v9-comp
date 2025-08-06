// Angular
import { ChangeDetectorRef, Component, OnDestroy, OnInit, ViewEncapsulation, Injector } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// RxJS
import { Observable, Subject } from 'rxjs';
// Store
import { Store } from '@ngrx/store';
import { AppState } from '../../../../core/reducers';
// Auth
import { AuthNoticeService } from '../../../../core/auth';
// Base
import { BaseService } from '../../../../services/base.service';
import { AccountController } from '../../../../APIs/AccountController';

@Component({
  selector: 'kt-lock-screen',
  templateUrl: './lock-screen.component.html',
  encapsulation: ViewEncapsulation.None
})
export class LockScreenComponent extends BaseService implements OnInit, OnDestroy {
  
  userName: string = null;

  // Public params
  sessionForm: FormGroup;
  loading = false;
  isLoggedIn$: Observable<boolean>;
  errors: any = [];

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


    const user = JSON.parse(localStorage.getItem('carnival_user'));
    if(user && user.token) {
      this.userName = user.email;
    } else {
      this.router.navigate([`/auth/login`]);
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
    this.sessionForm = this.formBuilder.group({

      password: [null, Validators.compose([
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(100)
      ])]

    });
  }

  /**
   * Form Submit
   */
  async submit() {
    const controls = this.sessionForm.controls;
    /** check form */
    if (this.sessionForm.invalid) {
      Object.keys(controls).forEach(controlName =>
        controls[controlName].markAsTouched()
      );
      return;
    }

    this.loading = true;

    let location = await this.httpService.GetLocationInfo();

    const authData = {
      email: JSON.parse(localStorage.getItem('carnival_user')).email,
      password: controls['password'].value,
      locationDto: location
    };

		this.httpService.POST(AccountController.Login, authData)
		.subscribe(res => {
      if(res.isPassed) {

        this.loading = false;
        
        // check if the user need to change his password
        if(res.data.changePassword) {
          this.router.navigate([`/auth/reset-password/${res.data.email}/${res.data.token}`]);
        } else {

          // sete info in local storage
          this.authService.storeUserDate(res.data);

          this.router.navigate(['/auth/select-company']);
        }

      } else {
        const msg = this.msgAfterCheckTransCode(res.message);
        this.authNoticeService.setNotice(msg, 'danger');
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
    const control = this.sessionForm.controls[controlName];
    if (!control) {
      return false;
    }

    const result = control.hasError(validationType) && (control.dirty || control.touched);
    // const result = control.hasError(validationType) && (this.sessionForm.dirty || this.sessionForm.touched);
    return result;
  }

}
