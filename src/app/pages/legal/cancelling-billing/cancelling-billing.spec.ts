import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CancellingBilling } from './cancelling-billing';

describe('CancellingBilling', () => {
  let component: CancellingBilling;
  let fixture: ComponentFixture<CancellingBilling>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CancellingBilling]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CancellingBilling);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
