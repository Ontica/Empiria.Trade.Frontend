/**
 * @license
 * Copyright (c) La Vía Óntica SC, Ontica LLC and contributors. All rights reserved.
 *
 * See LICENSE.txt in the project root for complete license information.
 */

import { Component } from '@angular/core';

import { Assertion, EventInfo } from '@app/core';

import { ArrayLibrary, clone } from '@app/shared/utils';

import { PackagingDataService } from '@app/data-services';

import { EmptySalesOrdersQuery, SalesOrdersQuery, PackagingHolder, EmptyPackagingHolder, PackagingQuery,
         mapPackagingDescriptorFromPackagingHolder, PackagingDescriptor } from '@app/models';

import { PickingsExplorerEventType } from '../../picking/pickings-explorer/pickings-explorer.component';

import { PackagingTabbedViewEventType } from '../packaging-tabbed-view/packaging-tabbed-view.component';


@Component({
  selector: 'emp-trade-packagings-main-page',
  templateUrl: './packagings-main-page.component.html',
})
export class PackagingsMainPageComponent {

  isLoading = false;

  queryExecuted = false;

  query: SalesOrdersQuery = EmptySalesOrdersQuery;

  isLoadingSelection = false;

  dataList: PackagingDescriptor[] = [];

  selectedData: PackagingHolder = EmptyPackagingHolder();

  displayTabbedView = false;


  constructor(private packagingData: PackagingDataService) { }


  onPickingsExplorerEvent(event: EventInfo) {
    switch (event.type as PickingsExplorerEventType) {
      case PickingsExplorerEventType.SEARCH_CLICKED:
        Assertion.assertValue(event.payload.query, 'event.payload.query');
        this.setQueryAndClearData(event.payload.query as PackagingQuery);
        this.searchPickings(this.query);
        return;
      case PickingsExplorerEventType.CLEAR_CLICKED:
        Assertion.assertValue(event.payload.query, 'event.payload.query');
        this.setQueryAndClearData(event.payload.query as PackagingQuery);
        return;
      case PickingsExplorerEventType.SELECT_CLICKED:
        Assertion.assertValue(event.payload.entry, 'event.payload.entry');
        Assertion.assertValue(event.payload.entry.pickingUID, 'event.payload.entry.pickingUID');
        this.getPicking(event.payload.entry.pickingUID);
        return;
      default:
        console.log(`Unhandled user interface event ${event.type}`);
        return;
    }
  }


  onPackagingTabbedViewEvent(event: EventInfo) {
    switch (event.type as PackagingTabbedViewEventType) {
      case PackagingTabbedViewEventType.CLOSE_BUTTON_CLICKED:
        this.setSelectedData(EmptyPackagingHolder());
        return;
      case PackagingTabbedViewEventType.UPDATED:
        Assertion.assertValue(event.payload.dataUID, 'event.payload.dataUID');
        this.refreshSelectedData(event.payload.dataUID);
        return;
      default:
        console.log(`Unhandled user interface event ${event.type}`);
        return;
    }
  }


  private searchPickings(query: PackagingQuery) {
    this.isLoading = true;

    this.packagingData.searchPickings(query)
      .firstValue()
      .then(x => this.setDataList(x))
      .finally(() => this.isLoading = false)
  }


  private getPicking(dataUID: string, refresh: boolean = false) {
    this.isLoadingSelection = true;

    this.packagingData.getPicking(dataUID)
      .firstValue()
      .then(x => this.resolveGetPicking(x, refresh))
      .finally(() => this.isLoadingSelection = false);
  }


  private refreshSelectedData(dataUID: string) {
    this.getPicking(dataUID, true);
  }


  private resolveGetPicking(data: PackagingHolder, refresh: boolean = false) {
    this.setSelectedData(data);

    if (refresh) {
      this.insertDataToList(data);
    }
  }


  private setQueryAndClearData(query: PackagingQuery) {
    this.query = Object.assign({}, query);
    this.setDataList([], false);
    this.setSelectedData(EmptyPackagingHolder());
  }


  private setDataList(dataList: PackagingDescriptor[], queryExecuted: boolean = true) {
    this.dataList = dataList;
    this.queryExecuted = queryExecuted;
  }


  private setSelectedData(data: PackagingHolder) {
    this.selectedData = clone<PackagingHolder>(data);
    this.displayTabbedView = !!this.selectedData.packing.picking.orderNo; // ajustar esto
  }


  private insertDataToList(data: PackagingHolder) {
    if (this.queryExecuted) {
      const dataToInsert = mapPackagingDescriptorFromPackagingHolder(data);
      const dataListNew = ArrayLibrary.insertItemTop(this.dataList, dataToInsert, 'pickingUID');
      this.setDataList(dataListNew);
    }
  }

}
