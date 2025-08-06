import { Component, OnInit, Injector, ViewChild } from '@angular/core';
import { BaseService } from '../../../../services/base.service';
import { takeUntil } from 'rxjs/operators';
import { StripeService, StripeCardComponent} from "ngx-stripe";
// APIs
import { PaymentController } from '../../../../APIs/PaymentController';

@Component({
  selector: 'kt-company-payment-methods',
  templateUrl: './company-payment-methods.component.html',
  styleUrls: ['./company-payment-methods.component.scss']
})
export class CompanyPaymentMethodsComponent extends BaseService implements OnInit {
  methods: any[] = [];
  showCardForm: boolean = false;
  clickedRecordId: string;

  // Stripe
  @ViewChild(StripeCardComponent, { static: true }) card: StripeCardComponent;

  cardOptions = {
    style: {
      base: {
        iconColor: '#666EE8',
        color: '#31325F',
        lineHeight: '40px',
        fontWeight: 300,
        fontFamily: '"Helvetica Neue", Helvetica, sans-serif',
        fontSize: '18px',
        '::placeholder': {
          color: '#CFD7E0'
        }
      }
    }
  };

  elementsOptions = {
    locale: 'en'
  };

  constructor(public injector: Injector, private stripeService: StripeService) {
    super(injector);
  }

  ngOnInit() {
    this.loadMethods();
  }

  getMethodIcon(name: string): string {

    let result = './assets/img/Visa.png';
    let path = './assets/img/payment_methods';

    if (name == 'Visa') result = `${path}/Visa.png`;
    else if (name == 'MasterCard') result = `${path}/MasterCard.png`;
    else if (name == 'American Express') result = `${path}/AmericanExpress.png`;
    else if (name == 'Diners Club') result = `${path}/DinersClub.jpg`;
    else if (name == 'JCB') result = `${path}/JCB.png`;
    else if (name == 'UnionPay') result = `${path}/UnionPay.png`;
    else if (name == 'Discover') result = `${path}/Discover.png`;

    return result;
  }

  loadMethods() {
    this.loadingData = true;
    const url = PaymentController.GetAllUserPaymentMethods + `?userId=${this.loggedInUser.id}`;
    this.httpService.GET(url)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(res => {

        if (res.isPassed) {
          this.loadingData = false;
          this.methods = res.data;
          this._ref.detectChanges();
        } else {
          this.OnIsPassedFalse(res.message);
        }

      }, err => this.OnExceptionError());

  }

  addCard() {

    // this.loading = true;
    const name = 'Test Card';
    console.log(this.card)
    if (this.card) {

      this.stripeService
        .createToken(this.card.getCard(), { name })
        .subscribe(result => {
          if (result.token) {
            // Use the token to create a charge or a customer
            // https://stripe.com/docs/charges
            const url = PaymentController.AddCardToCustomer + `?userId=${this.loggedInUser.id}&sourceToken=${result.token.id}`;
            this.httpService.POST(url)
              .pipe(takeUntil(this.ngUnsubscribe))
              .subscribe(res => {

                if (res.isPassed) {
                  this.loading = false;
                  this.loadMethods();
                  this.showCardForm = false;
                  this.card.getCard().clear();
                  this._ref.detectChanges();
                } else {
                  this.OnIsPassedFalse(res.message);
                }

              }, err => this.OnExceptionError());


          } else if (result.error) {
            // Error creating the token
            this.loading = false;
            console.log(result.error.message);
            this.OnIsPassedFalse(result.error.message);
          }
        });

    }

  }


  removeCard() {
    this.loading = true;
    const url = PaymentController.RemoveCardFromCustomer + `?userId=${this.loggedInUser.id}&sourceToken=${this.clickedRecordId}`;
    this.httpService.DELETE(url)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(res => {

        if (res.isPassed) {
          this.loading = false;
          this.showCardForm = false;
          this.modalService.dismissAll();
          this.loadMethods();
          this._ref.detectChanges();
        } else {
          this.OnIsPassedFalse(res.message);
        }

      }, err => this.OnExceptionError());

  }

}
