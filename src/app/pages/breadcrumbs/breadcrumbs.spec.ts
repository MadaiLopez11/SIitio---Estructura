import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BreadcrumbsPage } from './breadcrumbs';

describe('BreadcrumbsPage', () => {
  let component: BreadcrumbsPage;
  let fixture: ComponentFixture<BreadcrumbsPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BreadcrumbsPage]
    })
      .compileComponents();

    fixture = TestBed.createComponent(BreadcrumbsPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  })
});
