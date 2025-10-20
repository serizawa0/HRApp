import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AboutGBLComponent } from './about-gblcomponent';

describe('AboutGBLComponent', () => {
  let component: AboutGBLComponent;
  let fixture: ComponentFixture<AboutGBLComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AboutGBLComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AboutGBLComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
