import { Component, OnInit, Injector } from '@angular/core';
import { TicketDto, TicketDtoFilter } from '../../../../models/support/Ticket';
import { BaseService } from '../../../../services/base.service';
import { TicketTypesEnum, TicketStatusesEnum } from '../../../../models/enum/Enums';
import { takeUntil } from 'rxjs/operators';
// APIs
import { TicketsController } from '../../../../APIs/TicketsController';

@Component({
  selector: 'kt-tickets',
  templateUrl: './tickets-list.component.html',
  styleUrls: ['./tickets-list.component.scss']
})
export class TicketsListComponent extends BaseService implements OnInit {

  isUpdate: boolean = false;
  clickedTicket: any;
  ticketDto: TicketDto = new TicketDto();
  clickedRecordId: number;
  singleDeletion: boolean = true;

  // load drp
  ticketTypesEnum = TicketTypesEnum;
  ticketStatusesEnum = TicketStatusesEnum;

  constructor(public injector: Injector) {
    super(injector, { dataUrl: TicketsController.Tickets, filterDto: new TicketDtoFilter() });

    this.subheaderService.setSubheaderVars({
      addBtnUrl: '/support/tickets/create',
      addBtnPermission: ['LocalAdmin', 'Manager', 'StandardUser'],
      title: this.translate.instant('SUBHEADERS.TICKETS'),
      objectDetails: null
    });

    if (this.router.url.includes('profile')) {

      if(this.loggedInUser) {
        this.filterDto.createdBy = this.loggedInUser.id;
        this.getPage(1);
      }

    } else {
      this.getPage(1);
    }

  }

  ngOnInit() {

  }




  getRibbonClass(statusId): string {
    let className: string;

    if(statusId == this.ticketStatusesEnum.Open)
      className = "danger";
    if(statusId == this.ticketStatusesEnum.Reviewed)
      className = "info";
    if(statusId == this.ticketStatusesEnum.Closed)
      className = "success";

    return className;
  }

  closeTicket() {

    if(!this.clickedTicket) {
      const msg  = "Please select ticket that you want to close!."; 
     this.toastrService.error(msg);
      return;
    }

    this.loading = true;
    const url = TicketsController.CloseTicket + `?ticketId=${this.clickedTicket.id}`;
    this.httpService.PUT(url)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
      if(res.isPassed) {
        this.loading = false;
        this.modalService.dismissAll();
        this.getPage(1);
      } else {
        this.OnIsPassedFalse(String(res.message));
      }
    }, err => this.OnExceptionError());

  }

}