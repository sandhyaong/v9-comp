// Angular
import { Component, OnInit, Injector } from '@angular/core';
// Base
import { BaseService } from '../../../../services/base.service';
// APIs
import { DashboardController } from '../../../../APIs/DashboardController'; 

@Component({
  selector: 'kt-sections-stats',
  templateUrl: './sections-stats.component.html',
  styleUrls: ['./sections-stats.component.scss']
})
export class SectionsStatsComponent extends BaseService implements OnInit {


  constructor(public injector: Injector) {
    super(injector, { dataUrl: DashboardController.GetSectionsStats, filterDto: new Object() });
  }

  ngOnInit(): void {
    this.getPage(1)
  }


}
