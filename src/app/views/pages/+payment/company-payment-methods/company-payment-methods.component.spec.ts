import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CompanyPaymentMethodsComponent } from './company-payment-methods.component';

describe('CompanyPaymentMethodsComponent', () => {
  let component: CompanyPaymentMethodsComponent;
  let fixture: ComponentFixture<CompanyPaymentMethodsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CompanyPaymentMethodsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CompanyPaymentMethodsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
