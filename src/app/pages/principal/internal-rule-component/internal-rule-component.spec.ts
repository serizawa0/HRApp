import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InternalRuleComponent } from './internal-rule-component';

describe('InternalRuleComponent', () => {
  let component: InternalRuleComponent;
  let fixture: ComponentFixture<InternalRuleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InternalRuleComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InternalRuleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
