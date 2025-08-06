import { Component, OnInit, Injector, ViewChild } from '@angular/core';
import { Column } from '../../../../../directives/import/import.component';
import { takeUntil, map } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { BaseService } from '../../../../../services/base.service';
import { ImportComponent } from '../../../../../directives/import/import.component';
// APIs
import { CostumesController } from '../../../../../APIs/CostumesController';
import { CostumeDto } from '../../../../../models/costume/Costume';

@Component({
  selector: 'kt-import-costume',
  templateUrl: './import-costume.component.html',
  styleUrls: ['./import-costume.component.scss']
})
export class ImportCostumeComponent extends BaseService implements OnInit {

  @ViewChild(ImportComponent, {static: false}) importComponent: ImportComponent;
  sectionId: number;
  costumes: CostumeDto[] = [];

  columns: Column[] = [
    {isRequired: true, name: 'NAME', chooseFromDrp: false, values: null}, // 0
    {isRequired: true, name: 'PRICE', chooseFromDrp: false, values: null}, // 1
    {isRequired: true, name: 'GENDER', chooseFromDrp: false, values: null}, // 2
    {isRequired: false, name: 'LINE_TYPE', chooseFromDrp: false, values: null}, // 3
    {isRequired: true, name: 'MIN_PAYMENT', chooseFromDrp: true, values: null}, // 4
    {isRequired: false, name: 'DESCRIPTION', chooseFromDrp: true, values: null}, // 5
    {isRequired: true, name: 'URL', chooseFromDrp: true, values: null}, // 6
  ]

  constructor(public injector: Injector) {
    super(injector);

    if (this.router.url.includes('import')) {
      this.activatedRoute.paramMap.subscribe(params => {
        this.sectionId = Number(params.get('sectionId'));
        // this.loadDataById(this.sectionId);
      });
    }

    this.subheaderService.setSubheaderVars({
      addBtnUrl: null,
      addBtnPermission: [],
      title: 'Import costumes',
      objectDetails: null
    });
  }

  ngOnInit() {
  }


  onNotify(message:string):void {
    // map to DTO
    this.costumes = this.importComponent.originalData;
    this.costumes.forEach(x => x.sectionId = this.sectionId);
    console.log(this.costumes);
    

    // Validate from the backend
    this.importComponent.submitting = true;
    this.httpService.POST(CostumesController.ImportCostumes, this.costumes)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
        
      if(res.isPassed) {
        this.importComponent.successRes = res.data;
        this.importComponent.isValid = true;
        this.importComponent.errors = [];
        this.importComponent.submitting = false;
        this.importComponent.importDone = true;
        this._ref.detectChanges();
      } else {
        this.importComponent.isValid = false;
        this.importComponent.submitting = false;
        this.importComponent.errors = res.data;
        this._ref.detectChanges();
      }

    }, err => this.OnExceptionError());

  }

}
