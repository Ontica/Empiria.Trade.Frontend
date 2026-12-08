/**
 * @license
 * Copyright (c) La Vía Óntica SC, Ontica LLC and contributors. All rights reserved.
 *
 * See LICENSE.txt in the project root for complete license information.
 */

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PickingItemsTableComponent } from './picking-items-table.component';


describe('PickingItemsTableComponent', () => {
  let component: PickingItemsTableComponent;
  let fixture: ComponentFixture<PickingItemsTableComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PickingItemsTableComponent]
    });
    fixture = TestBed.createComponent(PickingItemsTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
