import { Component, OnInit, Injector, Input, ElementRef, ViewChild, EventEmitter, Output } from '@angular/core';
import { Location } from '@angular/common';
import { BaseService } from '../../services/base.service';
import { CostumeDto } from '../../models/costume/Costume';
import * as XLSX from 'xlsx';
import { ExcelModel } from '../../../config';

export interface Column {
  isRequired: boolean;
  name: string;
  chooseFromDrp: boolean;
  values: any[];
}
export interface TD {
  value: any;
  chooseFromDrp: boolean;
  mapped: boolean;
}


@Component({
  selector: 'kt-import',
  templateUrl: './import.component.html',
  styleUrls: ['./import.component.scss']
})
export class ImportComponent extends BaseService implements OnInit {
  @ViewChild('wizard', { static: true }) el: ElementRef;
  wizard: any;

  isValid: boolean = false;
  submitting: boolean = false;
  importDone: boolean = false;
  errors: string[] = [];
  successRes: any;

  @Input('objectType') objectType: string;
  @Input('columns') columns: Column[];
  @Output() notify: EventEmitter<string> = new EventEmitter<string>();
  companyId: number;
  loadingFile: boolean = false;
  excelModelUrl: string;

  selected: CostumeDto[] = [];
  excelData: any;
  data: any;
  loadingExcel: boolean = false;
  acceptedFiles = ".xlsx, .XLSX, .xls, .XLS, .csv, .CSV";
  acceptedFiles_list = [".xlsx", ".XLSX", ".xls", ".XLS", ".csv", ".CSV"];
  columnNames: string[];

  // Data table
  searchKeys = [];
  sortBy = 'name';
  sortDesc = true;
  perPage = 10;
  filterVal = '';
  currentPage = 1;
  totalItems = 0;
  filteredData: CostumeDto[] = [];
  originalData: CostumeDto[] = [];
  checkAll = false;

  constructor(public injector: Injector, private _location: Location) {
    super(injector);

    if (this.loggedInUser.company) {
      this.companyId = this.loggedInUser.company.id;
    }

  }

  ngOnInit() {
  }

  backClicked() {
    this._location.back();
  }

  ngAfterViewInit(): void {
    this.excelModelUrl = ExcelModel + `${this.objectType}.xlsx`;
    // Initialize form wizard
    this.wizard = new KTWizard(this.el.nativeElement, {
      startStep: 1
    });

    // Validation before going to next page
    this.wizard.on('beforeNext', (wizardObj) => {
      // https://angular.io/guide/forms
      // https://angular.io/guide/form-validation
      // validate the form and use below function to stop the wizard's step
      // wizardObj.stop();

      if (this.importDone) {
        wizardObj.stop();
      }

      if (wizardObj.getStep() == 1 || wizardObj.getStep() == 2) {
        if (!this.originalData || this.originalData.length == 0) {
          this.toastrService.error('Upload file first');
          wizardObj.stop();
        }
      }

    });

    // Change event
    this.wizard.on('change', function (wizard) {
      setTimeout(function () {
        KTUtil.scrollTop();
      }, 500);
    });
  }


  getListOfPreValues(tdIndex: number): string[] {
    let result: string[];
    this.columns.forEach(r => {
      if (r.name.toUpperCase() == this.columnNames[tdIndex].toUpperCase() && r.chooseFromDrp) {
        result = r.values;
      }
    });

    return result;
  }

  cancel() {
    this.originalData = [];
    this.selected = [];
  }

  onFileChange(evt: any) {

    this.originalData = [];
    this.selected = [];
    this.loadingExcel = true;

    /* wire up file reader */
    const target: DataTransfer = <DataTransfer>(evt.target);
    if (target.files.length !== 1) throw new Error('Can not use multiple files');

    // Validate file extension
    let fileName = evt.target.files[0].name as string;
    let ext = fileName.slice(fileName.lastIndexOf('.'))
    if (target.files.length == 1 && !this.acceptedFiles_list.includes(ext)) {
      const msg = "Un Supported file type to import. Supported files are (.XLSX, .XLS, .CSV)";
      this.toastrService.error(msg);
      return;
    }

    const reader: FileReader = new FileReader();
    reader.onload = (e: any) => {
      /* read workbook */
      const bstr: string = e.target.result;
      const wb: XLSX.WorkBook = XLSX.read(bstr, { type: 'binary' });

      /* grab first sheet */
      const wsname: string = wb.SheetNames[0];
      const ws: XLSX.WorkSheet = wb.Sheets[wsname];

      /* save data */
      // this.data = <AOA>(XLSX.utils.sheet_to_json(ws, {header: 1}));

      let excelData: any[] = XLSX.utils.sheet_to_json(ws, { header: 1, defval: '' });
      let filtered = excelData.filter(x => {
        return x != null && !isArrayEmpty(x);
      });

      filtered.forEach((r: string[], i: number) => {
        console.log(r);

        if (i == 0) {

          if (r.length < this.columns.filter(x => x.isRequired).length) {
            this.toastrService.error('Columns count not enough');
            return;
          }

          let names = this.columns.map(x => x.name);
          this.columnNames = r.map(x => names.includes(x.toUpperCase()) ? x.toUpperCase() : 'NOTMAPPED').slice(0);

        } else {

          let row = new CostumeDto();
          row.name = r[0];
          row.price = Number(r[1]);
          row.gender = r[2];
          row.lineType = r[3];
          row.minPaymentValue = Number(r[4]);
          row.description = r[5];
          row.url = r[6];
          this.originalData.push(row);

        }

      });

      this.loadData();
      setTimeout(() => {
        const msg = "File was uploaded successfully";
        this.toastrService.success(msg);
        this.wizard.goNext();
      }, 100);
    };
    reader.readAsBinaryString(target.files[0]);

    this.loadingExcel = false;

  }


  validate() {
    this.submitting = true;
    this.errors = [];

    // check if column is dublicated
    let findDuplicates = this.columnNames.filter((item, index) => this.columnNames.indexOf(item) != index);
    const uniqueNames = this.columnNames.filter((x, i, a) => a.indexOf(x) == i);
    uniqueNames.forEach(r => {
      if (findDuplicates.includes(r) && r.trim().toUpperCase() != 'NOTMAPPED') {
        this.errors.push(`Column {${r}} is duplicated`);
        this.isValid = false;
      }
    });

    // Check if there are enough required columns
    let namesThatRequired = this.columns.filter(x => x.isRequired).map(x => x.name);
    let actualNames = this.columnNames.filter(x => x != 'NOTMAPPED');
    namesThatRequired.forEach(x => {
      if (!actualNames.includes(x)) {
        this.errors.push(`Column {${x}} is required`);
        this.isValid = false;
      }
    });

    if (this.errors.length > 0) {
      this.isValid = false;
      this._ref.detectChanges();
    } else {

      // Check required fields
      // this.originalData.forEach((row, rowIndex) => {
      //   row.forEach((r1, i) => {
      //     if(namesThatRequired.includes(this.columnNames[i]) && (!r1.value || r1.value == '')) {
      //       this.errors.push(`Row number ${rowIndex+1}:  ${this.columnNames[i]} is required`);
      //       this.isValid = false;
      //     }
      //   })
      // });

      if (this.errors.length > 0) {
        this.isValid = false;
        this._ref.detectChanges();
      }
      else {
        this.notify.emit('submit');
      }

    }

  }

  //#region Table
  toogleCheckAll(e) {
    this.checkAll = e.target.checked;

    if (this.checkAll) {
      this.selected = [];
      this.originalData.forEach(r => {
        this.selected.push(r);
      })
    } else {
      this.selected = [];
    }

  }

  isSelected(vendor) {
    return this.selected.some(function (r) {
      return vendor == r;
    });
  }
  handleSelection(e, row) {

    if (e.target.checked && this.selected.indexOf(row) == -1) {
      this.selected.push(row);
    } else if (!e.target.checked && this.selected.indexOf(row) > -1) {
      this.selected.splice(this.selected.indexOf(row), 1);
    }

  }

  removeSelected() {

    this.selected.forEach(r => {
      if (this.originalData.indexOf(r) > -1) {
        this.originalData.splice(this.originalData.indexOf(r), 1);
      }
    });

    this.selected = [];
    this.checkAll = false;
    this.update();
  }

  loadData() {
    this.update();
  }

  get totalPages() {
    return Math.ceil(this.totalItems / this.perPage);
  }

  update() {
    const data = this.filterData(this.originalData);

    this.totalItems = data.length;

    this.sort(data);
    this.filteredData = this.paginate(data);
    this._ref.detectChanges();
  }

  filterData(data) {
    const filter = this.filterVal.toLowerCase()
    return !filter ?
      data.slice(0) :
      data.filter(d => {
        return Object.keys(d)
          .filter(k => this.searchKeys.includes(k))
          .map(k => String(d[k]))
          .join('|')
          .toLowerCase()
          .indexOf(filter) !== -1 || !filter;
      });
  }

  sort(data) {
    data.sort((a: any, b: any) => {
      a = typeof (a[this.sortBy]) === 'string' ? a[this.sortBy].toUpperCase() : a[this.sortBy];
      b = typeof (b[this.sortBy]) === 'string' ? b[this.sortBy].toUpperCase() : b[this.sortBy];

      if (a < b) return this.sortDesc ? 1 : -1;
      if (a > b) return this.sortDesc ? -1 : 1;
      return 0;
    })
  }

  paginate(data) {
    const perPage = parseInt(String(this.perPage));
    const offset = (this.currentPage - 1) * perPage;

    return data.slice(offset, offset + perPage);
  }

  setSort(key) {
    if (this.sortBy !== key) {
      this.sortBy = key;
      this.sortDesc = false;
    } else {
      this.sortDesc = !this.sortDesc;
    }

    this.currentPage = 1;
    this.update();
  }
  //#endregion
}



function isArrayEmpty(my_arr): boolean {
  for (var i = 0; i < my_arr.length; i++) {
    if (my_arr[i] != null && my_arr[i] != undefined && my_arr[i] != "" && my_arr[i] != " ")
      return false;
  }
  return true;
}