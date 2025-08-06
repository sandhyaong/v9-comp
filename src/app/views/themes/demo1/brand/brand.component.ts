// Angular
import { AfterViewInit, Component, OnInit, ViewChild, ElementRef, ChangeDetectorRef } from '@angular/core';
// Layout
import { LayoutConfigService, ToggleOptions } from '../../../../core/_base/layout';
import { HtmlClassService } from '../html-class.service';

@Component({
	selector: 'kt-brand',
	templateUrl: './brand.component.html',
})
export class BrandComponent implements OnInit, AfterViewInit {
	@ViewChild('toggle', {static: true}) el: ElementRef;

	// Public properties
	headerLogo: string;
	headerName: string = 'Carnival';
	headerStickyLogo: string;
	hideHeaderName: boolean = false;

	toggleOptions: ToggleOptions = {
		target: 'body',
		targetState: 'kt-aside--minimize',
		togglerState: 'kt-aside__brand-aside-toggler--active'
	};

	/**
	 * Component constructor
	 * 
	 * @param layoutConfigService: LayoutConfigService
	 * @param htmlClassService: HtmlClassService
	 */
	constructor(private _ref: ChangeDetectorRef, private layoutConfigService: LayoutConfigService, public htmlClassService: HtmlClassService) {
	}

	/**
	 * @ Lifecycle sequences => https://angular.io/guide/lifecycle-hooks
	 */

	/**
	 * On init
	 */
	ngOnInit(): void {
		// this.headerLogo = this.layoutConfigService.getLogo();
		this.headerLogo = 'assets/img/logo.png';
		this.headerStickyLogo = this.layoutConfigService.getStickyLogo();
	}
 
	/**
	 * On after view init
	 */
	ngAfterViewInit(): void {

		const toggle = new KTToggle(this.el.nativeElement);

		// Change event
		toggle.on('toggle', (toggleObj) => {
			if(toggleObj.getState() == 'on') {
				this.hideHeaderName = true;
			}
			else if(toggleObj.getState() == 'off') {
				this.hideHeaderName = false;
			}
			this._ref.detectChanges();
		});

	}
}
