/**
 * @license
 * Copyright (c) La Vía Óntica SC, Ontica LLC and contributors. All rights reserved.
 *
 * See LICENSE.txt in the project root for complete license information.
 */

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PackagingTabbedViewComponent } from './packaging-tabbed-view.component';

describe('PackagingTabbedViewComponent', () => {
  let component: PackagingTabbedViewComponent;
  let fixture: ComponentFixture<PackagingTabbedViewComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PackagingTabbedViewComponent]
    });
    fixture = TestBed.createComponent(PackagingTabbedViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
