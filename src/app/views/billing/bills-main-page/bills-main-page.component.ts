/**
 * @license
 * Copyright (c) La Vía Óntica SC, Ontica LLC and contributors. All rights reserved.
 *
 * See LICENSE.txt in the project root for complete license information.
 */

import { Component, OnDestroy, OnInit } from '@angular/core';

import { Assertion, EventInfo, isEmpty } from '@app/core';

import { View } from '@app/data';

import { PresentationLayer, SubscriptionHelper } from '@app/core/presentation';

import { MainUIStateSelector } from '@app/presentation/exported.presentation.types';

import { BillsDataService } from '@app/data-services';

import { BillHolder, BillDescriptor, BillsQuery, EmptyBillHolder, EmptyBillsQuery,
         OrdersQueryType } from '@app/models';

import { BillsExplorerEventType } from '../bills-explorer/bills-explorer.component';

import { BillTabbedViewEventType } from '../bill-tabbed-view/bill-tabbed-view.component';


@Component({
  selector: 'emp-ng-bills-main-page',
  templateUrl: './bills-main-page.component.html',
})
export class BillsMainPageComponent implements OnInit, OnDestroy {

  helper: SubscriptionHelper;

  queryType: OrdersQueryType = OrdersQueryType.Sales;

  query: BillsQuery = Object.assign({}, EmptyBillsQuery);

  data: BillDescriptor[] = [];

  selectedData: BillHolder = EmptyBillHolder;

  displayTabbedView = false;

  isLoading = false;

  isLoadingSelection = false;

  submitted = false;

  queryExecuted = false;


  constructor(private uiLayer: PresentationLayer,
              private billsData: BillsDataService,) {
    this.helper = uiLayer.createSubscriptionHelper();
  }


  ngOnInit() {
    this.subscribeToCurrentViewChanges();
  }


  ngOnDestroy() {
    this.helper.destroy();
  }


  onBillsExplorerEvent(event: EventInfo) {
    switch (event.type as BillsExplorerEventType) {
      case BillsExplorerEventType.SEARCH_CLICKED:
        Assertion.assertValue(event.payload.query, 'event.payload.query');
        this.setQueryAndClearExplorerData(event.payload.query as BillsQuery);
        this.searchBills(this.query);
        return;
      case BillsExplorerEventType.CLEAR_CLICKED:
        Assertion.assertValue(event.payload.query, 'event.payload.query');
        this.setQueryAndClearExplorerData(event.payload.query as BillsQuery);
        return;
      case BillsExplorerEventType.SELECT_CLICKED:
        Assertion.assertValue(event.payload.item, ' event.payload.item');
        Assertion.assertValue(event.payload.item.uid, 'event.payload.item.uid');
        this.getBill(event.payload.item.uid);
        return;
      default:
        console.log(`Unhandled user interface event ${event.type}`);
        return;
    }
  }


  onBillTabbedViewEvent(event: EventInfo) {
    switch (event.type as BillTabbedViewEventType) {
      case BillTabbedViewEventType.CLOSE_BUTTON_CLICKED:
        this.setSelectedData(EmptyBillHolder);
        return;
      default:
        console.log(`Unhandled user interface event ${event.type}`);
        return;
    }
  }


  private subscribeToCurrentViewChanges() {
    this.helper.select<View>(MainUIStateSelector.CURRENT_VIEW)
      .subscribe(x => this.setExplorerConfigFromCurrentView(x));
  }


  private setExplorerConfigFromCurrentView(view: View) {
    switch (view.name) {
      case 'VentasViews.Facturacion':
      default:
        this.queryType = OrdersQueryType.Sales;
        return;
    }
  }


  private searchBills(query: BillsQuery) {
    this.isLoading = true;

    this.billsData.searchBills(query)
      .firstValue()
      .then(x => this.setData(x, true))
      .finally(() => this.isLoading = false);
  }


  private getBill(dataUID: string) {
    this.isLoadingSelection = true;

    this.billsData.getBill(dataUID)
      .firstValue()
      .then(x => this.setSelectedData(x))
      .finally(() => this.isLoadingSelection = false);
  }


  private setQueryAndClearExplorerData(query: BillsQuery) {
    this.query = Object.assign({}, query);
    this.setData([], false);
    this.setSelectedData(EmptyBillHolder);
  }


  private setData(data: BillDescriptor[], queryExecuted: boolean = true) {
    this.data = data ?? [];;
    this.queryExecuted = queryExecuted;
  }


  private setSelectedData(data: BillHolder) {
    this.selectedData = data;
    this.displayTabbedView = !isEmpty(this.selectedData.bill);
  }

}
