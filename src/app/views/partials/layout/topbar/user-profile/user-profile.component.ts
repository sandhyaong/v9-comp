// Angular
import { Component, Input, OnInit, Injector, OnDestroy } from '@angular/core';
// RxJS
import { Observable, Subscription } from 'rxjs';
// NGRX
import { select, Store } from '@ngrx/store';
// State
import { AppState } from '../../../../../core/reducers';
import { currentUser, Logout, User } from '../../../../../core/auth';
// Services
import { BaseService } from '../../../../../services/base.service';
import { AccountController } from '../../../../../APIs/AccountController';
import { takeUntil } from 'rxjs/operators';


@Component({
	selector: 'kt-user-profile',
	templateUrl: './user-profile.component.html',
})
export class UserProfileComponent extends BaseService implements OnInit, OnDestroy {
	// Public properties
	user: any;
	displayName: string = "";
	subscription: Subscription;

	@Input() avatar: boolean = true;
	@Input() greeting: boolean = true;
	@Input() badge: boolean;
	@Input() icon: boolean;

	/**
	 * Component constructor
	 *
	 * @param store: Store<AppState>
	 */
	constructor(public injector: Injector, private store: Store<AppState>) {
		super(injector);

		setTimeout(() => {
			this.subscription = this.authService.loggedInUser$
			.subscribe(res => {	
        this.user = res;
        if(this.user && this.user.firstName && this.user.lastName) {
          this.displayName = `${this.user.firstName} ${this.user.lastName}`;
        } else if(this.user && this.user.email) {
          this.displayName = this.user.email;
        }
				this.detectChanges();
			});
		});
		
	}

	/**
	 * @ Lifecycle sequences => https://angular.io/guide/lifecycle-hooks
	 */

	/**
	 * On init
	 */
	ngOnInit() {}


	ngOnDestroy() {
	}

	/**
	 * Log out
	 */
	async logout() {
		
		// add transaction
		let location = await this.httpService.GetLocationInfo();

		const body = {
			userId: this.loggedInUser.id,
			locationDto: location
		}

		this.httpService.POST(AccountController.AddLogoutTransaction, body)
		.pipe(takeUntil(this.ngUnsubscribe))
		.subscribe(res => {
			if(res.isPassed) {
				console.log('Added logout transaction');
			} else {
				console.log('Faild to add logout transaction');
			}
		}, err => this.OnExceptionError());

		this.permissionsService.loadPermissions([""]);
		this.authService.logout();

	}
}
