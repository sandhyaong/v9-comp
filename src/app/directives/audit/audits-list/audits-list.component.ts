import { Component, OnInit, Injector } from '@angular/core';
import { BaseService } from '../../../services/base.service';
import { Audits, Audit } from '../../../models/common/ObjectAudit';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'kt-audits-list',
  templateUrl: './audits-list.component.html',
  styleUrls: ['./audits-list.component.scss']
})
export class AuditsListComponent extends BaseService implements OnInit {

  selectedAudit: Audit = new Audit();
  objectId: number;
  objectName: string;
  objectType: string;
  clickedRecord: any;

  constructor(public injector: Injector) {
    super(injector, { dataUrl: '', filterDto: new Object() });

    this.activatedRoute.paramMap
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(params => {
      this.objectId = Number(params.get('objectId'));
      this.objectName = params.get('objectName');
      this.objectType = params.get('objectType');

      this.subheaderService.setSubheaderVars({
        addBtnUrl: null,
        addBtnPermission: [],
        title: this.objectType + ' Audits',
        objectDetails: {name: this.objectName, logoPath: null}
      });

      this.selectedAudit = new Audits().getObjectByType(this.objectType);
      if(this.selectedAudit) {
        this.dataUrl = this.selectedAudit.dataUrl;
        this.filterDto.objectId = this.objectId;
        this.getPage(1);
      }

    });
  }
  test() {
    console.log(this.clickedRecord)
  }

  ngOnInit() {

  }

}
