import { Component, OnInit, Injector } from '@angular/core';
import { BaseService } from '../../../../../services/base.service';
import { takeUntil } from 'rxjs/operators';
// APIs
import { PaymentController } from '../../../../../APIs/PaymentController';
import { InvoiceFilterDto } from '../../../../../models/payment/Invoice';

@Component({
  selector: 'kt-invoices-list',
  templateUrl: './invoices-list.component.html',
  styleUrls: ['./invoices-list.component.scss']
})
export class InvoicesListComponent extends BaseService implements OnInit {

  companyId: number;

  constructor(public injector: Injector) {
    super(injector, { dataUrl: PaymentController.GetAllInvoices, filterDto: new InvoiceFilterDto() });

    this.subheaderService.setSubheaderVars({
      addBtnUrl: null,
      addBtnPermission: [],
      title: 'Invoices',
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
