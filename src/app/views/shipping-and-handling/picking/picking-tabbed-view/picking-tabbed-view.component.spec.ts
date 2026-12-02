/**
 * @license
 * Copyright (c) La Vía Óntica SC, Ontica LLC and contributors. All rights reserved.
 *
 * See LICENSE.txt in the project root for complete license information.
 */

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PickingTabbedViewComponent } from './picking-tabbed-view.component';

describe('PickingTabbedViewComponent', () => {
  let component: PickingTabbedViewComponent;
  let fixture: ComponentFixture<PickingTabbedViewComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PickingTabbedViewComponent]
    });
    fixture = TestBed.createComponent(PickingTabbedViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
