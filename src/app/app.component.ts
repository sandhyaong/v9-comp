import { Subscription } from 'rxjs';
// Angular
import { ChangeDetectionStrategy, Component, OnDestroy, OnInit, Injector } from '@angular/core';
import { NavigationEnd } from '@angular/router';
// Layout
import { LayoutConfigService, SplashScreenService, TranslationService } from './core/_base/layout';
// language list
import { locale as enLang } from './core/_config/i18n/en';
import { BaseService } from './services/base.service';


@Component({
	// tslint:disable-next-line:component-selector
	selector: 'body[kt-root]',
	templateUrl: './app.component.html',
	styleUrls: ['./app.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent extends BaseService implements OnInit, OnDestroy {
	// Public properties
	title = 'Carnival';
	loader: boolean;
	loadingAction: boolean = false;
	private unsubscribe: Subscription[] = []; // Read more: => https://brianflove.com/2016/12/11/anguar-2-unsubscribe-observables/

	/**
	 * Component constructor
	 *
	 * @param translationService: TranslationService
	 * @param router: Router
	 * @param layoutConfigService: LayoutCongifService
	 * @param splashScreenService: SplashScreenService
	 */
	constructor(private translationService: TranslationService,
				private layoutConfigService: LayoutConfigService,
				private splashScreenService: SplashScreenService,
				public injector: Injector) {

		super(injector);
		// register translations
		this.translationService.loadTranslations(enLang);
		this.translationService.setLanguage('en');
	}

	/**
	 * @ Lifecycle sequences => https://angular.io/guide/lifecycle-hooks
	 */

	/**
	 * On init
	 */
	ngOnInit(): void {
		// Check if public user is trying to login
		if(this.authService.roleMatch(['PublicUser'], {preventRedirct: true})) {
			this.authService.logout();				
		}

		// enable/disable loader
		this.loader = this.layoutConfigService.getConfig('loader.enabled');
		
		// disbale the page untile the action finsh
		this.authService.loadingAction$.subscribe(res => {
			this.loadingAction = Boolean(res);
			this._ref.detectChanges();
		});

		const routerSubscription = this.router.events.subscribe(event => {
			if (event instanceof NavigationEnd) {

				setTimeout(() => {
	
					// hide splash screen
					this.splashScreenService.hide();
	
					// scroll to top on every route change
					window.scrollTo(0, 0);
	
					// to display back the body content
					setTimeout(() => {
						document.body.classList.add('kt-page--loaded');
					}, 500);

				}, 1500);


			}
		});

		this.unsubscribe.push(routerSubscription);

		// load Permissions from local storage
		if(this.loggedInUser) {
			this.permissionsService.loadPermissions(this.loggedInUser.userRoles);
		}
	}

	/**
	 * On Destroy
	 */
	ngOnDestroy() {
		this.unsubscribe.forEach(sb => sb.unsubscribe());
	}

}
