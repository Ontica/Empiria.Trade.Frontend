/**
 * @license
 * Copyright (c) La Vía Óntica SC, Ontica LLC and contributors. All rights reserved.
 *
 * See LICENSE.txt in the project root for complete license information.
 */

import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';

import { Assertion, EventInfo } from '@app/core';

import { sendEvent } from '@app/shared/utils';

import { PackagingDescriptor } from '@app/models';

import { PickingsFilterEventType } from './pickings-filter.component';

import { PickingsTableEventType } from './pickings-table.component';


export enum PickingsExplorerEventType {
  SEARCH_CLICKED = 'PickingsExplorerComponent.Event.SearchClicked',
  CLEAR_CLICKED  = 'PickingsExplorerComponent.Event.ClearClicked',
  SELECT_CLICKED = 'PickingsExplorerComponent.Event.SelectClicked',
}

@Component({
  selector: 'emp-trade-pickings-explorer',
  templateUrl: './pickings-explorer.component.html',
})
export class PickingsExplorerComponent implements OnChanges {

  @Input() dataList: PackagingDescriptor[] = [];

  @Input() isLoading = false;

  @Input() queryExecuted = false;

  @Input() selectedUID: string | null = null;

  @Output() pickingsExplorerEvent = new EventEmitter<EventInfo>();

  cardTitle = 'Explorador de surtidos';

  cardHint = 'Seleccionar los filtros';


  ngOnChanges(changes: SimpleChanges) {
    if (changes.dataList) {
      this.setText();
    }
  }


  onPickingsFilterEvent(event: EventInfo) {
    switch (event.type as PickingsFilterEventType) {
      case PickingsFilterEventType.SEARCH_CLICKED:
        Assertion.assertValue(event.payload.query, 'event.payload.query');
        sendEvent(this.pickingsExplorerEvent, PickingsExplorerEventType.SEARCH_CLICKED, event.payload);
        return;
      case PickingsFilterEventType.CLEAR_CLICKED:
        Assertion.assertValue(event.payload.query, 'event.payload.query');
        sendEvent(this.pickingsExplorerEvent, PickingsExplorerEventType.CLEAR_CLICKED, event.payload);
        return;
      default:
        console.log(`Unhandled user interface event ${event.type}`);
        return;
    }
  }


  onPickingsTableEvent(event: EventInfo) {
    switch (event.type as PickingsTableEventType) {
      case PickingsTableEventType.ITEM_CLICKED:
        Assertion.assertValue(event.payload.entry.pickingUID, 'event.payload.entry.pickingUID');
        sendEvent(this.pickingsExplorerEvent,
          PickingsExplorerEventType.SELECT_CLICKED, event.payload);
        return;
      default:
        console.log(`Unhandled user interface event ${event.type}`);
        return;
    }
  }


  private setText() {
    if (!this.queryExecuted) {
      this.cardHint = 'Seleccionar los filtros';
      return;
    }

    this.cardHint = `${this.dataList.length} registros encontrados`;
  }

}
