import { Component, OnInit, Injector, ViewChild, ElementRef } from '@angular/core';
import { BaseService } from '../../../../../services/base.service';

@Component({
  selector: 'kt-print-invoice',
  templateUrl: './print-invoice.component.html',
  styleUrls: ['./print-invoice.component.scss']
})
export class PrintInvoiceComponent extends BaseService implements OnInit {
  
  constructor(public injector: Injector) {
    super(injector);
  }

  ngOnInit() {
  }

  print() {
    window.print();
  }

}
