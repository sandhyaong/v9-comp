import { OnDestroy } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Injector, ChangeDetectorRef } from "@angular/core";
import { Router, ActivatedRoute } from '@angular/router';
import { Observable, Subject } from 'rxjs';
// Services
import { HttpService } from './http.service';
import { AuthService } from './auth.service';
import { ReportService } from './report.service';
import { SubheaderService } from '../core/_base/layout';
import { LayoutUtilsService, MessageType } from '../../app/core/_base/crud';
// Lib
import * as numeral from 'numeral';
import { NgbModal, ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { TranslateService } from '@ngx-translate/core';
import { ToastrService } from 'ngx-toastr';
import { NgxPermissionsService } from 'ngx-permissions';
import { takeUntil } from 'rxjs/operators';
import * as moment from 'moment';
import { Buttons } from '../core/_base/layout/services/subheader.service';

export class ServiceLocator {
  static injector: Injector;
}

export class BaseService implements OnDestroy {

  subHeader: Buttons = new Buttons();
  loggedInUser: any;
  modalReference: any;
  loading = false;
  MessageType = MessageType;
  ngUnsubscribe = new Subject<void>();

  //#region Calendar variables
  months = [
    {id: 1, name: 'January', in3letters: 'Jan', daysInMonth: 31},
    {id: 2, name: 'February', in3letters: 'Feb', daysInMonth: 28},
    {id: 3, name: 'March', in3letters: 'Mar', daysInMonth: 31},
    {id: 4, name: 'April', in3letters: 'Apr', daysInMonth: 30},
    {id: 5, name: 'May', in3letters: 'May', daysInMonth: 31},
    {id: 6, name: 'June', in3letters: 'Jun', daysInMonth: 30},
    {id: 7, name: 'July', in3letters: 'Jul', daysInMonth: 31},
    {id: 8, name: 'August', in3letters: 'Aug', daysInMonth: 31},
    {id: 9, name: 'September', in3letters: 'Sep', daysInMonth: 30},
    {id: 10, name: 'October', in3letters: 'Oct', daysInMonth: 31},
    {id: 11, name: 'November', in3letters: 'Nov', daysInMonth: 30},
    {id: 12, name: 'December', in3letters: 'Dec', daysInMonth: 31},
  ];
  monthDays: number[];
  weekDays = [
    {id: 1, name: 'Saturday', in3letters: 'Sat'},
    {id: 2, name: 'Sunday', in3letters: 'Sun'},
    {id: 3, name: 'Monday', in3letters: 'Mon'},
    {id: 4, name: 'Tuesday', in3letters: 'Tue'},
    {id: 5, name: 'Wednesday', in3letters: 'Wed'},
    {id: 6, name: 'Thursday', in3letters: 'Thu'},
    {id: 7, name: 'Friday', in3letters: 'Fri'},
  ]
  //#endregion

  //#region FileExtension variables
  imageExtensions: string[] = ['png', 'jpg', 'jpeg', 'gif'];
  videoExtensions: string[] = ['mp4', 'webm', 'ogg'];
  audioExtensions: string[] = ['wav', 'mp3', 'ogg'];
  fileExtIcons: FileExtIcon[] = [
    { iconPath: './assets/media/files/doc.svg', supportedExt: ['doc', 'txt', 'docx'] },
    { iconPath: './assets/media/files/zip.svg', supportedExt: ['zip', 'rar'] },
    { iconPath: './assets/media/files/pdf.svg', supportedExt: ['pdf'] },
    { iconPath: './assets/media/files/css.svg', supportedExt: ['css'] },
    { iconPath: './assets/media/files/javascript.svg', supportedExt: ['js'] },
    { iconPath: './assets/media/files/xml.svg', supportedExt: ['xml'] },
    { iconPath: './assets/media/files/mp4.svg', supportedExt: ['mp4', 'webm', 'ogg', 'wav', 'mp3'] },
    { iconPath: './assets/media/files/html.svg', supportedExt: ['html'] },
    { iconPath: './assets/media/files/csv.svg', supportedExt: ['csv'] },
    { iconPath: './assets/media/files/jpg.svg', supportedExt: ['png', 'jpg', 'jpeg', 'gif'] },
  ];
  //#endregion

  //#region Table variables
  checkAll: boolean = false;
  selectedIds: number[] = [];
  data: any[] = [];
  data$: Observable<any[]>;
  currentPage: number = 1;
  perPage = 10;
  total: number = 0;
  loadingData: boolean;
  filterVal = '';
  filterDto: any = null;
  dataUrl: string = null;
  //#endregion

  //#region Services
  public datepipe: DatePipe;
  public modalService: NgbModal;
  public authService: AuthService;
  public httpService: HttpService;
  public reportService: ReportService;
  public router: Router;
  public activatedRoute: ActivatedRoute;
  public layoutUtilsService: LayoutUtilsService;
  public translate: TranslateService;
  public _ref: ChangeDetectorRef;
  public subheaderService: SubheaderService;
  public toastrService: ToastrService;
  public permissionsService: NgxPermissionsService;
  //#endregion


  constructor(public injector: Injector, params: TableParams = null) {
    this.datepipe = this.injector.get(DatePipe);
    this.modalService = this.injector.get(NgbModal);
    this.authService = this.injector.get(AuthService);
    this.httpService = this.injector.get(HttpService);
    this.router = this.injector.get(Router);
    this.activatedRoute = this.injector.get(ActivatedRoute);
    this.layoutUtilsService = this.injector.get(LayoutUtilsService);
    this.translate = this.injector.get(TranslateService);
    this.subheaderService = this.injector.get(SubheaderService);
    this._ref = this.injector.get(ChangeDetectorRef);
    this.reportService = this.injector.get(ReportService);
    this.toastrService = this.injector.get(ToastrService);
    this.permissionsService = this.injector.get(NgxPermissionsService);

    // Table
    if(params != null) {
      this.filterDto = params.filterDto;
      this.dataUrl = params.dataUrl;
    }

    this.loggedInUser = JSON.parse(localStorage.getItem('carnival_user'));

  }

  detectChanges() {
    // Programmatically run change detection to fix issue in Safari
    setTimeout(() => {
      this._ref.detectChanges();
    }, 500);
  }
 
  ngOnDestroy(): void {
    this.ngUnsubscribe.next();
    this.ngUnsubscribe.complete();
    this.subHeader = new Buttons();
    this.subheaderService.setButtons(this.subHeader);
  }

  //#region Validation Methods
  isEmpty(str) {
    return (!str || 0 === str.length);
  }

  isBlank(str) {
    return (!str || /^\s*$/.test(str));
  }
  //#endregion
  
  //#region Formatting Methods
  formatInt (v) {
    if(v) {
      return numeral(v).format('0,0')
    } else {
      return;
    }
  }

  formatPrice (p, k: boolean = false): string {
    if(p) {
      if(k) return numeral(p).format(`$0,0.00a`) + ' XCD';
      return numeral(p).format(`$0,0.00`) + ' XCD';
    } else {
      return '$0 XCD';
    }
  }

  formatDate(date: string) {
    if(date) {
      return this.datepipe.transform(new Date(date), 'd MMM y');
    } else {
      return;
    }
  }

  formatMonthDay(date: string) {
    if(date) {
      return this.datepipe.transform(new Date(date), 'd MMMM');
    } else {
      return;
    }
  }

  formatDateTime(date: string) {
    if(date) {
      return this.datepipe.transform(new Date(date), 'd MMM y, hh:mm a');
    } else {
      return;
    }
  }

  formatAddress(address) {
    if(address) {
      return `${address.street? address.street: '-'}  ${address.suburb? address.suburb: '-'}  ${address.state? address.state: '-'}`;
    } else {
      return;
    }
  }

  getReadableFileSize(sizeInBytes: number) {
    var _size = sizeInBytes;
    var fSExt = new Array('Bytes', 'KB', 'MB', 'GB'),
    i=0;
    while(_size>900) {_size/=1024;i++;}
    var exactSize = (Math.round(_size*100)/100) + ' ' + fSExt[i];
    return exactSize;
  }

  extractContent(s) {
    if(s) {
      s = s.replace(/<img .*?>/g,""); // To remove any image in description
    }
    var span = document.createElement('span');
    span.innerHTML = s;
    return span.textContent || span.innerText;
  }

  convertTime24To12(time): string {
    return moment(time, "HH:mm").format("h:mm A");
  }

  convertTime12To24(time: string): string {
    return moment(time, "h:mm A").format("HH:mm");
  }
  
  //#endregion
  
  //#region Bootstrap Modals Methods
  open(content, options = {}) {
    this.modalReference = this.modalService.open(content, options);
    this.modalReference.result.then((result) => {
      console.log(`Closed with: ${result}`);
    }, (reason) => {
      console.log(`Dismissed ${this.getDismissReason(reason)}`);
    });
  }

  public getDismissReason(reason: any): string {
    if (reason === ModalDismissReasons.ESC) {
      return 'by pressing ESC';
    } else if (reason === ModalDismissReasons.BACKDROP_CLICK) {
      return 'by clicking on a backdrop';
    } else {
      return  `with: ${reason}`;
    }
  }
  //#endregion

  //#region Table Methods
  setSort(sortProperty) {

    if(this.filterDto != null) {

      if (this.filterDto.SortProperty !== sortProperty) {
        this.filterDto.SortProperty = sortProperty;
        this.filterDto.IsAscending = true;
      } else {
        this.filterDto.IsAscending = !this.filterDto.IsAscending;
      }
      this.filterDto.ApplySort = true;
      this.currentPage = 1;
      this.getPage(1);
    }

  }

  filter() {
    this.currentPage = 1;
    this.getPage(1);
  }

  clearFilter() {

    if(this.filterDto != null) {

      Object.keys(this.filterDto).forEach(key => {
        if(key != "companyId"){
          this.filterDto[key] = null;
        }
      });

      this.currentPage = 1;
      this.getPage(1);

    }

  }

  get totalPages() {
    return Math.ceil(this.total / this.perPage);
  }

  getPage(page: number) {
    this.loadingData = true;
    const url = this.dataUrl + `?pageIndex=${page}&pageSize=${this.perPage}`;
    console.log(this.ReturnParameterizedUrl(url));

    this.httpService.GET(this.ReturnParameterizedUrl(url))
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
        if(res && res.data && res.data.list) {
          this.total = res.data.total || 0;
          this.currentPage = page || 0;
          this.data = res.data.list || [];
          this._ref.detectChanges();
        } else {
          this.total = 0;
          this.currentPage = 0;
          this.data = [];
        }
        this.loadingData = false;
      }, err => this.OnExceptionError())
  }

  ReturnParameterizedUrl(url: string) {

    if(this.filterDto != null) {

      Object.keys(this.filterDto).forEach(key => {
        if (this.filterDto[key] != null && this.filterDto[key] != undefined) {

          if(key == 'carnivalPeriodId') { // if admin want to filter by carnival year else will get only active
            this.filterDto['getFromAllPeriods'] = true;
          }

          if(Array.isArray(this.filterDto[key])) { // Incase you pass array of Ids 
            let arr = this.filterDto[key] as string[];
            url = url + `&&${key}=` + arr.join(',');
          } else {
            url = url + `&&${key}=` + this.filterDto[key];
          }

        }
      });

      // from admin true
      url = url + `&&fromAdmin=true`;
      return url;

    }

  }


  toogleCheckAll(e) {
    this.checkAll = e.target.checked;

    if(this.checkAll) {
      this.selectedIds = [];
      this.data.forEach(r => {
        this.selectedIds.push(r.id);
      })
    } else {
      this.selectedIds = [];
    }

  }

  handleSelction(e, record) {

    record.isSelected = e.target.checked;

    if(record.isSelected && !this.isSelected(record)) {
      this.selectedIds.push(record.id)
    }
    else if (!record.isSelected && this.isSelected(record)) {
      this.selectedIds.splice(this.selectedIds.indexOf(record.id), 1)
      if(this.selectedIds.length == 0){
        this.checkAll = false;
      }
    }

  }

  isSelected(record) {
    return this.selectedIds.some(function(id) {
      return record.id == id;
    });
  }
  //#endregion

  //#region Exception Handling Methods
  OnExceptionError() {
    let error = this.translate.instant('VALIDATION.EXCEPTION');
    this.toastrService.error(error);
    this.loading = false;
    this._ref.detectChanges();
  }

  OnIsPassedFalse(err: string = null) {
    let error = this.msgAfterCheckTransCode(err, false);
    this.toastrService.error(error);
    this.loading = false;
    this._ref.detectChanges();
  }

  OnIsPassedTrue(msg: string = null) {
    let message = this.msgAfterCheckTransCode(msg, true);
    this.toastrService.success(message);
    this.loading = false;
    this._ref.detectChanges();
  }

  msgAfterCheckTransCode(msg: string = null, isPassed: boolean = false) : string {
    let result: string;
    if(msg == null) {
      result = isPassed ? this.translate.instant('VALIDATION.SUCCESS'): this.translate.instant('VALIDATION.ERROR');
    } else {

      // chekc translation of the msg
      if(msg.includes('TransCode')) {

        var code = msg
                      .split(',')[0]
                      .split(':')[1]
                      .trim()
                      .toUpperCase();

        var params = msg
                      .split(',')
                      .slice(1)
                      .filter(Boolean);

        var obj = {};
        for(var i=0; i<params.length; i++) {
          var key = params[i].split(':')[0].trim();
          var val = params[i].split(':')[1].trim();
          obj[key] = val;
        }  

        code = `SERVER.${code}`;
        result = this.translate.instant(code, obj);

      } 
      else {
        result = msg;
      }

    }

    return result;
  }
  //#endregion

  //#region Files Methods
  getFileNameFromURL(url: string): string {
    return url.substr(url.lastIndexOf('\\') + 1);
  }

  getFileExtFromURL(url: string): string {
    return url.substr(url.lastIndexOf('.') + 1).toLowerCase();
  }

  isImage(url: string): boolean {
    const ext = this.getFileExtFromURL(url);
    return this.imageExtensions.includes(ext);
  }

  getFileType(url: string): string {
    url = url.trim().toLowerCase();
    const ext = this.getFileExtFromURL(url);
    if(this.imageExtensions.includes(ext)) {
      return 'image';
    } else if(this.videoExtensions.includes(ext)) {
      return 'video';
    } else if(this.audioExtensions.includes(ext)) {
      return 'audio';
    } else {
      return 'other';
    } 
  }

  getIconForFileType(ext: string): string {
    let result = './assets/media/files/doc.svg';
    this.fileExtIcons.forEach(r => {
      if(r.supportedExt.includes(ext))
        result = r.iconPath;
    });

    return result;
  }
  //#endregion



  groupBy(array, key) {

    return array.reduce((objectsByKeyValue, obj) => {
      const value = obj[key];
      objectsByKeyValue[value] = (objectsByKeyValue[value] || []).concat(obj);
      return objectsByKeyValue;
    }, {});

    /***
     * to loop in object
     * *ngFor="let record of defaultRoleActions | keyvalue"
     * {{ record.key }}
     * {{ record.value }}
     */

  }

}

export class TableParams {
  dataUrl: string;
  filterDto: any;
}

class FileExtIcon {
  iconPath: string = null;
  supportedExt: string[] = []; 
}