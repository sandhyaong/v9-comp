import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateUpdateTicketComponent } from './create-update-ticket.component';

describe('CreateUpdateTicketComponent', () => {
  let component: CreateUpdateTicketComponent;
  let fixture: ComponentFixture<CreateUpdateTicketComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CreateUpdateTicketComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateUpdateTicketComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
