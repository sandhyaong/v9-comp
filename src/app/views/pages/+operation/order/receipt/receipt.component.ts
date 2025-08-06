import { Component, OnInit, Injector } from '@angular/core';
import { BaseService } from '../../../../../services/base.service';
import { ReceiptDto } from '../../../../../models/payment/Receipt';
import { PaymentTypeEnum } from '../../../../../models/enum/Enums';
import { takeUntil, map } from 'rxjs/operators';
// APIs
import { ReceiptsController } from '../../../../../APIs/ReceiptsController';
// Send pds in email
import * as jsPDF from 'jspdf';
import html2canvas, { Options } from 'html2canvas';

@Component({
  selector: 'kt-receipt',
  templateUrl: './receipt.component.html',
  styleUrls: ['./receipt.component.scss']
})
export class ReceiptComponent extends BaseService implements OnInit {

  type: string;
  objectId: number;
  receiptDto: any;
  loadingReceipt: boolean = false;
  paymentTypeEnum = PaymentTypeEnum;
  error: string = null;
  grouped: any[] = [];
  email: string;
  firstPayment: boolean = false; // send email for first payment

  constructor(public injector: Injector) {
    super(injector);

    if (this.router.url.includes('receipt')) {
      this.activatedRoute.paramMap.subscribe(params => {
        this.objectId = Number(params.get('objectId'));
        this.type = params.get('type');
        this.loadDataById(this.objectId);

        this.subheaderService.setSubheaderVars({
          addBtnUrl: null,
          addBtnPermission: [],
          title: `${this.type == 'order' ? 'Order' : 'Payment'} Receipt`,
          objectDetails: null
        });

      });

      // send email
      this.activatedRoute.queryParams.subscribe(params => {
        this.firstPayment = Boolean(params['firstPayment']);
      });
    }

  }

  ngOnInit() { }

  loadDataById(id: number) {
    this.loadingReceipt = true;
    const url = this.type == 'order' ?
      ReceiptsController.GetOrderReceipt + `?orderId=${id}` :
      ReceiptsController.GetOrderPaymentReceipt + `?orderPaymentId=${id}`;
    this.httpService.GET(url)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(res => {
        if (res.isPassed) {
          this.email = res.data.customerEmail;
          this.receiptDto = res.data.recipt;
          console.log(this.receiptDto)
          this.loadingReceipt = false;
          this.grouped = this.groupBy(this.receiptDto.receiptItemDtos, 'costumeName');
          
          this._ref.detectChanges();
          // send email in first payment
          setTimeout(() => {
            if(this.firstPayment) {
              this.htmltoPDF();
            }
          }, 1000);

        } else {
          this.OnIsPassedFalse(res.message);
          this.loadingReceipt = false;
          this.error = res.message;
        }
      }, err => this.OnExceptionError());

  }

  print(): void {
    let printContents, popupWin;
    printContents = document.getElementById('print-section').innerHTML;
    popupWin = window.open('', '_blank', 'top=0,left=0,height=100%,width=auto');
    popupWin.document.open();
    popupWin.document.write(`
      <html>
        <head>
          <title>CarnivalReceipt</title>
          <link rel="stylesheet" type="text/css" href="../../../../../../assets/css/demo1/style.bundle.css">
          <link rel="stylesheet" type="text/css" href="../../../../../../assets/vendors/global/vendors.bundle.css">
          <link rel="stylesheet" type="text/css" href="../../../../../../assets/css/demo1/pages/invoices/invoice-2.css">
        </head>
        <body onload="window.print();window.close()">${printContents}</body>
      </html>`
    );
    popupWin.document.close();
  }


  htmltoPDF() {
    
    this.loading = true;

    window.scrollTo(0,0); 
    const opts: Partial<Options> = {
      scrollX: 0,
      scrollY: 0,
      allowTaint: true,
      useCORS: true,
      logging: false,
      height: window.outerHeight + window.innerHeight,
      windowHeight: window.outerHeight + window.innerHeight,
    };

    html2canvas(document.querySelector("#print-section"), opts)
    .then(canvas => {
      var pdf = new jsPDF('p', 'pt', [canvas.width, canvas.height]);
      var imgData = canvas.toDataURL("image/jpeg", 1.0);
      pdf.addImage(imgData, 0, 0, canvas.width, canvas.height);
      var file = pdf.output('blob')
      this.uploadFile(file);
      // pdf.save('converteddoc.pdf');
    });

  }

  uploadFile(file: any) {
    
    this.loading = true;

    let formData: FormData = new FormData();
    if (file) {
      formData.append('receipt.pdf', file, 'receipt.pdf');
    }
    formData.append('email', JSON.stringify(this.email));

    this.httpService.POST(ReceiptsController.SendReceiptEmail, formData, true)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => { 
      if(res.isPassed) {
        this.OnIsPassedTrue('Email is sent successfully');
        this.modalService.dismissAll();
        this.getPage(1);
      } else {
        this.OnIsPassedFalse(res.message);
      }
    }, err => this.OnExceptionError());

  }

}
