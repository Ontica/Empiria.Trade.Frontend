/**
 * @license
 * Copyright (c) La Vía Óntica SC, Ontica LLC and contributors. All rights reserved.
 *
 * See LICENSE.txt in the project root for complete license information.
 */

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PickingsExplorerComponent } from './pickings-explorer.component';

describe('PickingsExplorerComponent', () => {
  let component: PickingsExplorerComponent;
  let fixture: ComponentFixture<PickingsExplorerComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PickingsExplorerComponent]
    });
    fixture = TestBed.createComponent(PickingsExplorerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
