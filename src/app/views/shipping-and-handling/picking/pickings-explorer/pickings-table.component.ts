/**
 * @license
 * Copyright (c) La Vía Óntica SC, Ontica LLC and contributors. All rights reserved.
 *
 * See LICENSE.txt in the project root for complete license information.
 */

import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges, ViewChild } from '@angular/core';

import { CdkVirtualScrollViewport } from '@angular/cdk/scrolling';

import { TableVirtualScrollDataSource } from 'ng-table-virtual-scroll';

import { EventInfo } from '@app/core';

import { sendEvent } from '@app/shared/utils';

import { PackagingDescriptor } from '@app/models';

export enum PickingsTableEventType {
  ITEM_CLICKED = 'PickingsTableComponent.Event.ItemClicked',
}

@Component({
  selector: 'emp-trade-pickings-table',
  templateUrl: './pickings-table.component.html',
})
export class PickingsTableComponent implements OnChanges {

  @ViewChild(CdkVirtualScrollViewport) virtualScroll: CdkVirtualScrollViewport;

  @Input() dataList: PackagingDescriptor[] = [];

  @Input() queryExecuted = false;

  @Input() isLoading = false;

  @Input() selectedUID: string | null = null;

  @Output() pickingsTableEvent = new EventEmitter<EventInfo>();

  displayedColumns = ['orderNumber', 'orderTime', 'pickingNumber', 'customerName', 'statusName',
                      'salesAgentName', 'weight', 'totalPackages'];

  dataSource: TableVirtualScrollDataSource<PackagingDescriptor>;


  ngOnChanges(changes: SimpleChanges) {
    if (changes.dataList) {
      this.setDataTable();
      this.scrollToTop();
    }
  }


  onEntryClicked(entry: PackagingDescriptor) {
    sendEvent(this.pickingsTableEvent, PickingsTableEventType.ITEM_CLICKED, { entry });
  }


  private setDataTable() {
    this.dataSource = new TableVirtualScrollDataSource(this.dataList);
  }


  private scrollToTop() {
    if (this.virtualScroll) {
      this.virtualScroll.scrollToIndex(-1);
    }
  }

}
