import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HrLogin } from './hr-login';

describe('HrLogin', () => {
  let component: HrLogin;
  let fixture: ComponentFixture<HrLogin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HrLogin],
    }).compileComponents();

    fixture = TestBed.createComponent(HrLogin);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
