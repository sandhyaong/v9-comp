// Angular
import { AfterViewInit, Component, Input, OnDestroy, OnInit, ChangeDetectorRef } from '@angular/core';
// RxJS
import { Subscription } from 'rxjs';
// Layout
import { SubheaderService } from '../../../../../core/_base/layout';
import { Breadcrumb, ObjectDetails, Buttons } from '../../../../../core/_base/layout/services/subheader.service';



@Component({
	selector: 'kt-subheader1',
	templateUrl: './subheader1.component.html',
	styleUrls: ['./subheader1.component.scss']
})
export class Subheader1Component implements OnInit, OnDestroy, AfterViewInit {
	// Public properties
	@Input() fluid: boolean;
	@Input() clear: boolean;

	today: number = Date.now();
	title: string = '';

	buttons: Buttons = {
		importPage: null,
		importPermission: [],
		exportPermission: []
	};

	addBtnUrl: string = null;
	addBtnPermission: string[] = [];
	objectDetails: ObjectDetails = null;

	desc: string = '';
	breadcrumbs: Breadcrumb[] = [];

	// Private properties
	private subscriptions: Subscription[] = [];

	/**
	 * Component constructor
	 *
	 * @param subheaderService: SubheaderService
	 */
	constructor(public subheaderService: SubheaderService, private _ref: ChangeDetectorRef) {
	}

	/**
	 * @ Lifecycle sequences => https://angular.io/guide/lifecycle-hooks
	 */

	/**
	 * On init
	 */
	ngOnInit() {
	}

	/**
	 * After view init
	 */
	ngAfterViewInit(): void {

		// this.subscriptions.push(this.subheaderService.title$.subscribe(bt => {
		// 	// breadcrumbs title sometimes can be undefined
		// 	if (bt) {
		// 		Promise.resolve(null).then(() => {
		// 			this.title = bt.title;
		// 			this.desc = bt.desc;
		// 		});
		// 	}
		// }));

		this.subscriptions.push(this.subheaderService.subheaderVars$.subscribe(vars => {
			if (vars) {
				Promise.resolve(null).then(() => {
					this.title = vars.title;
					this.addBtnUrl = vars.addBtnUrl;
					this.objectDetails = vars.objectDetails;
					this.addBtnPermission = vars.addBtnPermission;
					setTimeout(() => {
						this._ref.detectChanges();
					}, 200);
				});
			}
		}));

		this.subscriptions.push(this.subheaderService.buttons$.subscribe(res => {
			if (res) {
				Promise.resolve(null).then(() => {
					this.buttons = res;
					setTimeout(() => {
						this._ref.detectChanges();
					}, 200);
				});
			}
		}));

		this.subscriptions.push(this.subheaderService.breadcrumbs$.subscribe(bc => {
			Promise.resolve(null).then(() => {
				this.breadcrumbs = bc;
			});
		}));
	}

	/**
	 * On destroy
	 */
	ngOnDestroy(): void {
		this.subscriptions.forEach(sb => sb.unsubscribe());
	}

	export(exportAll: boolean = true) {
		this.subheaderService.exportClicked$.next({clicked: true, exportAll: exportAll});
	}
}
