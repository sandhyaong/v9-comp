export class MenuConfig {
	public defaults: any = {
		header: {
			self: {},
			items: [
				{
					title: 'Settings',
					root: true,
					alignment: 'left',
					page: '/management/setting',
				}
			]
		},


		aside: {
			self: {},
			items: [
				// Dashboard
				{
					title: 'Dashboard',
					root: true,
					icon: 'flaticon2-dashboard',
					page: '/dashboard',
					bullet: 'dot',
				},
				// Users
				{
					title: 'Users',
					page: '/security/users',
					permission: ['SuperAdmin', 'LocalAdmin'],
					root: true,
					icon: 'flaticon-users-1',
					bullet: 'dot',
				},
				{
					// permission: ['SuperAdmin', 'LocalAdmin'],
					title: 'Operations',
					root: true,
					bullet: 'dot',
					icon: 'flaticon-businesswoman',
					submenu: [
						{
							title: 'Revellers',
							bullet: 'dot',
							page: '/operation/revellers',
							permission: ['SuperAdmin', 'LocalAdmin', 'StandardUser', 'Manager']
						},
						// {
						// 	title: 'Orders',
						// 	bullet: 'dot',
						// 	page: '/operation/orders',
						// 	permission: ['SuperAdmin', 'LocalAdmin', 'StandardUser', 'Manager']
						// },
						{
							title: 'Products',
							bullet: 'dot',
							page: '/operation/products',
							permission: ['SuperAdmin', 'LocalAdmin']
						},
						{
							title: 'Sections',
							bullet: 'dot',
							page: '/operation/sections',
							permission: ['SuperAdmin', 'LocalAdmin']
						},
						{
							title: 'Costumes',
							bullet: 'dot',
							page: '/operation/costumes',
							permission: ['SuperAdmin', 'LocalAdmin']
						},
					]
				},
				{
					permission:  ['SuperAdmin', 'LocalAdmin', 'StandardUser', 'Manager'],
					title: 'Management',
					root: true,
					bullet: 'dot',
					icon: 'flaticon-businesswoman',
					submenu: [
						{
							title: 'Settings',
							bullet: 'dot',
							page: '/management/setting',
							permission: ['SuperAdmin', 'LocalAdmin']
						},
						{
							title: 'Carnival Periods',
							bullet: 'dot',
							page: '/lookups/carnival-periods',
							permission: ['SuperAdmin', 'LocalAdmin']
						},
						// {
						// 	title: 'Promotions',
						// 	bullet: 'dot',
						// 	page: '/payment/coupons',
						// 	permission: ['SuperAdmin', 'LocalAdmin']
						// },
						// {
						// 	title: 'Delivery Queue',
						// 	bullet: 'dot',
						// 	page: '/management/fulfillment',
						// 	permission:  ['SuperAdmin', 'LocalAdmin', 'StandardUser', 'Manager']
						// },
						{
							title: 'Events',
							bullet: 'dot',
							page: '/management/events',
							permission: ['SuperAdmin', 'LocalAdmin']
						},
						{
							title: 'Articles',
							bullet: 'dot',
							page: '/management/articles',
							permission: ['SuperAdmin', 'LocalAdmin']
						},
						{
							title: 'Media',
							bullet: 'dot',
							page: '/management/media',
							permission: ['SuperAdmin', 'LocalAdmin']
						},
						{
							title: 'Testimonials',
							bullet: 'dot',
							page: '/management/testimonials',
							permission: ['SuperAdmin', 'LocalAdmin']
						},
						{
							title: 'Sponsors',
							bullet: 'dot',
							page: '/lookups/lookup/Sponsor',
							permission: ['SuperAdmin', 'LocalAdmin']
						},
						{
							title: 'Inbox Messages',
							bullet: 'dot',
							page: '/management/messages',
							permission: ['SuperAdmin', 'LocalAdmin']
						},
						{
							title: 'Social Media',
							bullet: 'dot',
							page: '/management/social-media',
							permission: ['SuperAdmin', 'LocalAdmin']
						},
						// {
						// 	title: 'Delivery Notes',
						// 	bullet: 'dot',
						// 	page: '/management/delivery-notes',
						// 	permission: ['SuperAdmin', 'LocalAdmin', 'StandardUser', 'Manager']
						// },
						{
							title: 'Contact Us',
							submenu: [
								{
									title: 'Client',
									bullet: 'dot',
									page: '/management/contact-us/client',
								},
								{
									title: 'Company',
									bullet: 'dot',
									page: '/management/contact-us/company',
								}
							]
						}
					]
				},
				{
					title: 'References',
					root: true,
					bullet: 'dot',
					icon: 'flaticon2-browser-2',
					permission: ['SuperAdmin', 'LocalAdmin'],
					submenu: [
						{
							title: 'Countries',
							bullet: 'dot',
							page: '/lookups/countries',
							permission: ['SuperAdmin', 'LocalAdmin']
						},
						{
							title: 'Cites',
							bullet: 'dot',
							page: '/lookups/cites',
							permission: ['SuperAdmin', 'LocalAdmin']
						},
						{
							title: 'Fees',
							bullet: 'dot',
							page: '/lookups/fees',
							permission: ['SuperAdmin', 'LocalAdmin']
						},
						{
							title: 'Vendors',
							bullet: 'dot',
							page: '/operation/vendors',
							permission: ['SuperAdmin', 'LocalAdmin']
						},
						{
							title: 'Vendor Sizes',
							bullet: 'dot',
							page: '/lookups/lookup/VendorSize',
							permission: ['SuperAdmin', 'LocalAdmin']
						},
						{
							title: 'Sizes',
							bullet: 'dot',
							page: '/lookups/sizes',
							permission: ['SuperAdmin', 'LocalAdmin']
						}, 
						{
							title: 'Colors',
							bullet: 'dot',
							page: '/lookups/lookup/Color',
							permission: ['SuperAdmin', 'LocalAdmin']
						},
						{
							title: 'Product Types',
							bullet: 'dot',
							page: '/lookups/lookup/ProductType',
							permission: ['SuperAdmin', 'LocalAdmin']
						},
						{
							title: 'Reveller Categories',
							bullet: 'dot',
							page: '/lookups/reveller-categories',
							permission: ['SuperAdmin', 'LocalAdmin']
						},
						{
							title: 'Event Categories',
							bullet: 'dot',
							page: '/lookups/lookup/EventCategory',
							permission: ['SuperAdmin', 'LocalAdmin']
						},
						{
							title: 'Decline Reasons',
							bullet: 'dot',
							page: '/lookups/lookup/DeclineReason',
							permission: ['SuperAdmin', 'LocalAdmin']
						},
						{
							title: 'Section Category',
							bullet: 'dot',
							page: '/lookups/lookup/SectionCategory',
							permission: ['SuperAdmin', 'LocalAdmin']
						},
					]
				},
				{
					permission: ['SuperAdmin', 'LocalAdmin', 'Manager', 'StandardUser'],
					title: 'Help Center',
					root: true,
					bullet: 'dot',
					icon: 'flaticon-businesswoman',
					submenu: [
						{
							title: 'Tickets',
							bullet: 'dot',
							page: '/support/tickets',
							permission: ['SuperAdmin', 'LocalAdmin', 'Manager', 'StandardUser']
						}
					]
				},

			]
		},
	};

	public get configs(): any {
		return this.defaults;
	}
}
