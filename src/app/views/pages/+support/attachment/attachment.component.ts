import { Component, OnInit, Input, Injector } from '@angular/core';
import { BaseService } from '../../../../services/base.service';

@Component({
  selector: 'attachment',
  templateUrl: './attachment.component.html',
  styleUrls: ['./attachment.component.scss']
})
export class AttachmentComponent extends BaseService implements OnInit {

  @Input() attchments: any; 

  constructor(public injector: Injector) {
    super(injector);
  }

  ngOnInit() {
  }

}
