import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Night } from './night';

describe('Night', () => {
  let component: Night;
  let fixture: ComponentFixture<Night>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Night]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Night);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
