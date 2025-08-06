import { Component, OnInit, Injector } from '@angular/core';
import { BaseService } from '../../../../../services/base.service';
import { CostumeFilterDto, CostumeDto } from '../../../../../models/costume/Costume';
import { takeUntil, map } from 'rxjs/operators';
// APIs
import { CostumesController } from '../../../../../APIs/CostumesController';
import { Observable } from 'rxjs';
import { CarnivalPeriodsController } from '../../../../../APIs/CarnivalPeriodsController';
import { SectionsController } from '../../../../../APIs/SectionsController';
import { SectionDto } from '../../../../../models/section/Section';
import { FormGroup, FormBuilder, FormControl, Validators, AbstractControl } from '@angular/forms';

@Component({
  selector: 'kt-costumes-list',
  templateUrl: './costumes-list.component.html',
  styleUrls: ['./costumes-list.component.scss']
})
export class CostumesListComponent extends BaseService implements OnInit {

  clickedRecord: CostumeDto = new CostumeDto();
  singleDeletion: boolean = true;
  productTypes$: Observable<any[]>;
  carnivalPeriods$: Observable<any[]>;
  // Duplicate
  objectForm: FormGroup;
  sections: SectionDto[] = [];

  constructor(public injector: Injector, private formBuilder: FormBuilder) {
    super(injector, { dataUrl: CostumesController.GetAllCostumes, filterDto: new CostumeFilterDto() });

    this.subheaderService.setSubheaderVars({
      addBtnUrl: '/operation/costumes/create',
      addBtnPermission: ['SuperAdmin', 'LocalAdmin'],
      title: 'Costumes',
      objectDetails: null
    });
  }

  ngOnInit() {
    this.loadCarnivalPeriods();
    this.getPage(1);

    this.objectForm = this.formBuilder.group({
      name: new FormControl(null, [Validators.required, Validators.maxLength(100)]),
      gender: new FormControl('Male', [Validators.required]),
      sectionId: new FormControl(null, [Validators.required]),
      lineType: new FormControl(null, []),
    });

    this.objectForm.controls['gender'].valueChanges
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(gender => {
      this.objectForm.controls['sectionId'].patchValue(null);
      this.objectForm.controls['lineType'].patchValue(null);
      this.loadSections(gender);
    });

    this.loadSections('Male');

  }

  
  loadSections(gender: string = '') { 
    const url = SectionsController.GetAllSections + `?gender=${gender}`;
    this.httpService.GET(url)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
      if(res.isPassed) {
        this.sections = res.data.list;
      } else {
        this.OnIsPassedFalse(res.message);
      }
    }, err => this.OnExceptionError());
  }

  loadCarnivalPeriods() {
    this.carnivalPeriods$ = this.httpService.GET(CarnivalPeriodsController.GetAllCarnivalPeriodsAsDrp).pipe(map((res:any)=> res.data));
  }

  delete() {
    if(this.singleDeletion) {
      this.deleteSingle();
    } else {
      // this.deleteRange();
    }
  }

  deleteSingle() {

    if(!this.singleDeletion && !this.clickedRecord.id) {
      const msg  = this.translate.instant('VALIDATION.SELECT_ITEM_TO_DELETE');
     this.toastrService.error(msg);
      return;
    }

    const url = CostumesController.RemoveCostume + `?costumeId=${this.clickedRecord.id}`;
    this.loading = true;
    this.httpService.DELETE(url)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
      if(res.isPassed) {
        this.loading = false;
        this.modalService.dismissAll();
        this.getPage(1);
      } else {
        this.modalService.dismissAll();
        this.OnIsPassedFalse(res.message);
      }
    }, err => this.OnExceptionError());

  }


  // Duplicate costume
  dublicate() {

    if(!this.clickedRecord.id) {
      this.toastrService.error('Select the costume first');
      return;
    }
    if(!this.objectForm.value.sectionId) {
      this.toastrService.error('Choose section first');
      return;
    }
    if(this.objectForm.value.gender == 'Female' && !this.objectForm.value.lineType) {
      this.toastrService.error('Choose line type first');
      return;
    }

		const controls = this.objectForm.controls;
		/** check form */
		if (this.objectForm.invalid) {
			Object.keys(controls).forEach(controlName =>
				controls[controlName].markAsTouched()
			);
			return;
    }

    let boody = {
      costumeId: this.clickedRecord.id,
      name: this.objectForm.value.name,
      gender: this.objectForm.value.gender,
      sectionId: this.objectForm.value.sectionId,
      lineType: this.objectForm.value.lineType
    }

    this.loading = true;
    this.httpService.POST(CostumesController.DuplicateCostume, boody)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
      if(res.isPassed) {
        this.objectForm.reset();
        this.modalService.dismissAll();
        this.getPage(1);
      } else {
        this.OnIsPassedFalse(res.message);
      }
    }, err => this.OnExceptionError());

  }
  setFormValue() {
    this.objectForm.controls["name"].patchValue(null);
    this.objectForm.controls["gender"].patchValue(this.clickedRecord.gender);
    this.objectForm.controls["sectionId"].patchValue(this.clickedRecord.sectionId);
    this.objectForm.controls["lineType"].patchValue(this.clickedRecord.lineType);
    this._ref.detectChanges();
  }
  isControlHasError(controlName: string, validationType: string): boolean {

    const control = this.objectForm.controls[controlName];
      
      if (!control) {
        return false;
      }

      const result = control.hasError(validationType) && (control.dirty || control.touched);
      // const result = control.hasError(validationType) && (this.loginForm.dirty || this.loginForm.touched);
      return result;
  }
  validator(control: string): boolean {
    const form_field = this.objectForm.get(control);
    if (!form_field.validator) {
      return false;
    }

    const validator = form_field.validator({} as AbstractControl);
    if (validator && validator.required) {
      return true;
    }
    return false;
  }

}
