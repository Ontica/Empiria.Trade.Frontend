/**
 * @license
 * Copyright (c) La Vía Óntica SC, Ontica LLC and contributors. All rights reserved.
 *
 * See LICENSE.txt in the project root for complete license information.
 */

import { Component, EventEmitter, Input, Output } from '@angular/core';

import { Assertion, EventInfo } from '@app/core';

import { sendEvent } from '@app/shared/utils';

import { MessageBoxService } from '@app/shared/services';

import { SkipIf } from '@app/shared/decorators';

import { PackagingDataService } from '@app/data-services';

import { EmptyPacking, InventoryOrderFields, SaleOrderItem, Packing } from '@app/models';

import {
  InventoryOrderHeaderEventType
} from '@app/views/inventory/inventory-order/inventory-order-header.component';

import { PackingStatusEventType } from '../../packing/packing-view/packing-status.component';


export enum PickingEditorEventType {
  PICKING_UPDATED = 'PickingEditorComponent.Event.PickingUpdated',
}

@Component({
  selector: 'emp-trade-picking-editor',
  templateUrl: './picking-editor.component.html',
})
export class PickingEditorComponent {

  @Input() pickingUID: string = '';

  @Input() packing: Packing = EmptyPacking;

  @Input() items: SaleOrderItem[] = [];

  @Input() canEdit: boolean = false;

  @Output() pickingEditorEvent = new EventEmitter<EventInfo>();

  submitted = false;


  constructor(private packagingData: PackagingDataService,
              private messageBox: MessageBoxService) {

  }


  onPackingStatusEvent(event: EventInfo) {
    switch (event.type as PackingStatusEventType) {
      case PackingStatusEventType.VIEW_ITEMS_CLICKED:
        this.messageBox.showInDevelopment('Ver productos', this.items);
        return;
      default:
        console.log(`Unhandled user interface event ${event.type}`);
        return;
    }
  }


  @SkipIf('submitted')
  onInventoryOrderHeaderEvent(event: EventInfo) {
    switch (event.type as InventoryOrderHeaderEventType) {
      case InventoryOrderHeaderEventType.UPDATE:
        Assertion.assertValue(event.payload.dataFields, 'event.payload.dataFields');
        this.updatePicking(event.payload.dataFields as InventoryOrderFields);
        return;
      default:
        console.log(`Unhandled user interface event ${event.type}`);
        return;
    }
  }


  private updatePicking(dataFields: InventoryOrderFields) {
    this.submitted = true;

    this.packagingData.updatePicking(this.pickingUID, dataFields)
      .firstValue()
      .then(x => sendEvent(this.pickingEditorEvent, PickingEditorEventType.PICKING_UPDATED, { data: x }))
      .finally(() => this.submitted = false);
  }

}
