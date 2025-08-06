import { Component, OnInit, Injector } from '@angular/core';
import { BaseService } from '../../../../../services/base.service';
import { TestimonialFilterDto } from '../../../../../models/setting/Testimonial';
import { TestimonialsController } from '../../../../../APIs/TestimonialsController';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'kt-testimonials-list',
  templateUrl: './testimonials-list.component.html',
  styleUrls: ['./testimonials-list.component.scss']
})
export class TestimonialsListComponent extends BaseService implements OnInit {

  clickedRecordId: number;
  singleDeletion: boolean = true;
  
  constructor(public injector: Injector) {
    super(injector, { dataUrl: TestimonialsController.GetAllTestimonials, filterDto: new TestimonialFilterDto() });
    this.subheaderService.setSubheaderVars({
      addBtnUrl: '/management/testimonials/create',
      addBtnPermission: ['SuperAdmin', 'LocalAdmin'],
      title: 'Testimonials',
      objectDetails: null
    });
  }

  ngOnInit() {
    this.getPage(1);
  }

  delete() {
    if(this.singleDeletion) {
      this.deleteSingle();
    } else {
      this.deleteRange();
    }
  }

  deleteSingle() {

    if(!this.singleDeletion && !this.clickedRecordId) {
      const msg  = this.translate.instant('VALIDATION.SELECT_ITEM_TO_DELETE');
     this.toastrService.error(msg);
      return;
    }

    const url = TestimonialsController.RemoveTestimonial + `?testimonialId=${this.clickedRecordId}`;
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


  deleteRange() {

    if(this.singleDeletion && this.selectedIds.length == 0) {
      const msg  = this.translate.instant('VALIDATION.SELECT_ITEMS_TO_DELETE');
     this.toastrService.error(msg);
      return;
    }

    this.loading = true;
    this.httpService.DELETE(TestimonialsController.RemoveMultipleTestimonial, this.selectedIds)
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

}
