import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomizeSelectionComponent } from './customize-selection.component';

describe('CustomizeSelectionComponent', () => {
  let component: CustomizeSelectionComponent;
  let fixture: ComponentFixture<CustomizeSelectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomizeSelectionComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CustomizeSelectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
