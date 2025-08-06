// Angular
import { Component, OnInit, Injector } from '@angular/core';
// Base
import { BaseService } from '../../../../services/base.service';
// APIs
import { DashboardController } from '../../../../APIs/DashboardController'; 

@Component({
  selector: 'kt-best-selling',
  templateUrl: './best-selling.component.html',
  styleUrls: ['./best-selling.component.scss']
})
export class BestSellingComponent extends BaseService implements OnInit {

  constructor(public injector: Injector) {
    super(injector, { dataUrl: DashboardController.GetBestSellingCostumes, filterDto: new Object() });
  }

  ngOnInit(): void {
    this.getPage(1)
  }

}
