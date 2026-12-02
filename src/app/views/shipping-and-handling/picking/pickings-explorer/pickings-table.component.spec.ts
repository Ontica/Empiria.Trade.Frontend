/**
 * @license
 * Copyright (c) La Vía Óntica SC, Ontica LLC and contributors. All rights reserved.
 *
 * See LICENSE.txt in the project root for complete license information.
 */

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PickingsTableComponent } from './pickings-table.component';

describe('PickingsTableComponent', () => {
  let component: PickingsTableComponent;
  let fixture: ComponentFixture<PickingsTableComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PickingsTableComponent]
    });
    fixture = TestBed.createComponent(PickingsTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
