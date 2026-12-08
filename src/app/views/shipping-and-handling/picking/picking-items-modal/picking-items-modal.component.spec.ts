/**
 * @license
 * Copyright (c) La Vía Óntica SC, Ontica LLC and contributors. All rights reserved.
 *
 * See LICENSE.txt in the project root for complete license information.
 */

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PickingItemsModalComponent } from './picking-items-modal.component';

describe('PickingItemsModalComponent', () => {
  let component: PickingItemsModalComponent;
  let fixture: ComponentFixture<PickingItemsModalComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PickingItemsModalComponent]
    });
    fixture = TestBed.createComponent(PickingItemsModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
