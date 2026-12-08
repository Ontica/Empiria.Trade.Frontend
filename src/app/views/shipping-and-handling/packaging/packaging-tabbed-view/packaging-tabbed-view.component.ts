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


export enum PackagingTabbedViewEventType {
  CLOSE_BUTTON_CLICKED = 'PackagingTabbedViewComponent.Event.CloseButtonClicked',
  UPDATED              = 'PackagingTabbedViewComponent.Event.Updated',
}

@Component({
  selector: 'emp-trade-packaging-tabbed-view',
  templateUrl: './packaging-tabbed-view.component.html',
})
export class PackagingTabbedViewComponent implements OnChanges {

  @Input() data: PackagingHolder = EmptyPackagingHolder();

  @Output() packagingTabbedViewEvent = new EventEmitter<EventInfo>();

  title = '';

  hint = '';

  selectedTabIndex = 0;


  ngOnChanges() {
    this.setTitle();
  }


  onClose() {
    sendEvent(this.packagingTabbedViewEvent, PackagingTabbedViewEventType.CLOSE_BUTTON_CLICKED);
  }


  onPickingEditorEvent(event: EventInfo) {
    switch (event.type as PickingEditorEventType) {
      case PickingEditorEventType.PICKING_UPDATED:
        this.emitUpdated();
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
        this.emitUpdated();
        return;
      default:
        console.log(`Unhandled user interface event ${event.type}`);
        return;
    }
  }


  private emitUpdated() {
    const payload = { dataUID: this.data.packing.picking.uid };
    sendEvent(this.packagingTabbedViewEvent, PackagingTabbedViewEventType.UPDATED, payload);
  }


  private setTitle() {
    const customer = `${this.data.orderData.customer.name} ` +
      `(${!this.data.orderData.customer.priceList ? 'N/D' : this.data.orderData.customer.priceList}) `
    const orderDataTime = DateStringLibrary.format(this.data.orderData.orderTime);
    const totalPackages = this.data?.packing.data.totalPackages ?? '0';
    const status = this.data.packing.picking.status?.name ?? 'N/D';

    this.title = `${this.data.packing.picking.orderNo}: ${totalPackages} paquetes <span class="tag tag-small">${status}</span>`;
    this.hint = `<strong>${customer} </strong> &nbsp; &nbsp; | &nbsp; &nbsp; ${orderDataTime}`;
  }

}
