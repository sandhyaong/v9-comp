import { Component, OnInit, Injector } from '@angular/core';
import { BaseService } from '../../../../../services/base.service';
import { takeUntil } from 'rxjs/operators';
// APIs
import { PaymentController } from '../../../../../APIs/PaymentController';
import { ChargeFilterDto } from '../../../../../models/payment/Charge';


@Component({
  selector: 'kt-payments-list',
  templateUrl: './payments-list.component.html',
  styleUrls: ['./payments-list.component.scss']
})
export class PaymentsListComponent extends BaseService implements OnInit {

  companyId: number;

  constructor(public injector: Injector) {
    super(injector, { dataUrl: PaymentController.GetAllPaymentHistory, filterDto: new ChargeFilterDto() });

    this.subheaderService.setSubheaderVars({
      addBtnUrl: null,
      addBtnPermission: [],
      title: 'Payments',
      objectDetails: null
    });

    if (this.loggedInUser && this.loggedInUser.company) {
      this.companyId = this.loggedInUser.company.id;
      this.filterDto.companyId = this.companyId;
      this.getPage(1);
    }
    
  }

  ngOnInit() {
    
  }



}
