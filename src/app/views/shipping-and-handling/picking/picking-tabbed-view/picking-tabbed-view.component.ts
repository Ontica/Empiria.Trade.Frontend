/**
 * @license
 * Copyright (c) La Vía Óntica SC, Ontica LLC and contributors. All rights reserved.
 *
 * See LICENSE.txt in the project root for complete license information.
 */

import { Component, EventEmitter, Input, OnChanges, Output } from '@angular/core';

import { DateStringLibrary, EventInfo } from '@app/core';

import { EmptyPackagingHolder, PackagingHolder} from '@app/models';

import { sendEvent } from '@app/shared/utils';

import {
  PackingViewEventType
} from '@app/views/shipping-and-handling/packing/packing-view/packing-view.component';

import { PickingEditorEventType } from '@app/views/shipping-and-handling/picking/picking-editor/picking-editor.component';


export enum PickingTabbedViewEventType {
  CLOSE_BUTTON_CLICKED = 'PickingTabbedViewComponent.Event.CloseButtonClicked',
  UPDATED              = 'PickingTabbedViewComponent.Event.Updated',
}

@Component({
  selector: 'emp-trade-picking-tabbed-view',
  templateUrl: './picking-tabbed-view.component.html',
})
export class PickingTabbedViewComponent implements OnChanges {

  @Input() data: PackagingHolder = EmptyPackagingHolder();

  @Output() pickingTabbedViewEvent = new EventEmitter<EventInfo>();

  title = '';

  hint = '';

  selectedTabIndex = 0;


  ngOnChanges() {
    this.setTitle();
  }


  onClose() {
    sendEvent(this.pickingTabbedViewEvent, PickingTabbedViewEventType.CLOSE_BUTTON_CLICKED);
  }


  onPickingEditorEvent(event: EventInfo) {
    switch (event.type as PickingEditorEventType) {
      case PickingEditorEventType.PICKING_UPDATED:
        sendEvent(this.pickingTabbedViewEvent, PickingTabbedViewEventType.UPDATED, event.payload);
        return;
      default:
        console.log(`Unhandled user interface event ${event.type}`);
        return;
    }
  }


  onPackingViewEvent(event: EventInfo) {
    switch (event.type as PackingViewEventType) {
      case PackingViewEventType.PACKING_UPDATED:
      case PackingViewEventType.ORDER_SUPPLIED:
        const payload = {
          dataUID: this.data.packing.picking.uid,
        };
        sendEvent(this.pickingTabbedViewEvent, PickingTabbedViewEventType.UPDATED, payload);
        return;
      default:
        console.log(`Unhandled user interface event ${event.type}`);
        return;
    }
  }


  private setTitle() {
    const customer = `${this.data.orderData.customer.name} ` +
      `(${!this.data.orderData.customer.priceList ? 'N/D' : this.data.orderData.customer.priceList}) `
    const orderDataTime = DateStringLibrary.format(this.data.orderData.orderTime);
    const totalPackages = this.data?.packing.data.totalPackages ?? '0';
    const status = this.data.packing.picking.status?.name ?? 'N/D';

    this.title = `${this.data.packing.picking.orderNo}: ${totalPackages} <span class="tag tag-small">${status}</span>`;
    this.hint = `<strong>${customer} </strong> &nbsp; &nbsp; | &nbsp; &nbsp; ${orderDataTime}`;
  }

}
