/**
 * @license
 * Copyright (c) La Vía Óntica SC, Ontica LLC and contributors. All rights reserved.
 *
 * See LICENSE.txt in the project root for complete license information.
 */

import { Component, EventEmitter, Input, Output } from '@angular/core';

import { EventInfo } from '@app/core';

import { PickingItemLocation } from '@app/models';

import { sendEvent } from '@app/shared/utils';


export enum PickingItemsModalEventType {
  CLOSE_MODAL_CLICKED = 'PickingItemsModalComponent.Event.CloseModalClicked',
}

@Component({
  selector: 'emp-trade-picking-items-modal',
  templateUrl: './picking-items-modal.component.html',
})
export class PickingItemsModalComponent {

  @Input() items: PickingItemLocation[] = [];

  @Output() pickingItemsModalEvent = new EventEmitter<EventInfo>();

  onClose() {
    sendEvent(this.pickingItemsModalEvent, PickingItemsModalEventType.CLOSE_MODAL_CLICKED);
  }

}
