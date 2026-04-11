import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserbookingDetailComponent } from './userbooking-details.component';

describe('UserbookingDetailsComponent', () => {
  let component: UserbookingDetailComponent;
  let fixture: ComponentFixture<UserbookingDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserbookingDetailComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(UserbookingDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
