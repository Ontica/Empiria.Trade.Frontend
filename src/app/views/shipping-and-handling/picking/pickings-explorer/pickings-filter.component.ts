/**
 * @license
 * Copyright (c) La Vía Óntica SC, Ontica LLC and contributors. All rights reserved.
 *
 * See LICENSE.txt in the project root for complete license information.
 */

import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';

import { FormBuilder, FormControl, FormGroup } from '@angular/forms';

import { ApplicationStatusService, EventInfo, Identifiable } from '@app/core';

import { empExpandCollapse, FormHelper, sendEvent } from '@app/shared/utils';

import { SalesDataService, SearcherAPIS } from '@app/data-services';

import { Customer, DateRange, PackagingQuery, OrderShippingStatusList, OrdersQueryType,
         ShippingMethodList } from '@app/models';


export enum PickingsFilterEventType {
  SEARCH_CLICKED = 'PickingsFilterComponent.Event.SearchClicked',
  CLEAR_CLICKED  = 'PickingsFilterComponent.Event.ClearClicked',
}

interface PickingsFilterFormModel extends FormGroup<{
  status: FormControl<string>
  customer: FormControl<Customer>;
  keywords: FormControl<string>;
  period: FormControl<DateRange>;
  shippingMethod: FormControl<string>;
  shippingStatus: FormControl<string>;
}> { }

@Component({
  selector: 'emp-trade-pickings-filter',
  templateUrl: './pickings-filter.component.html',
  animations: [empExpandCollapse],
})
export class PickingsFilterComponent implements OnChanges, OnInit {

  @Input() queryExecuted: boolean = false;

  @Output() pickingsFilterEvent = new EventEmitter<EventInfo>();

  form: PickingsFilterFormModel;

  formHelper = FormHelper;

  statusList: Identifiable[] = [];

  shippingMethodList: Identifiable[] = ShippingMethodList;

  shippingStatusList: Identifiable[] = OrderShippingStatusList;

  customersWithContactsAPI = SearcherAPIS.customersWithContacts;

  isLoading = false;

  showFilters = false;


  constructor(private appStatus: ApplicationStatusService,
              private salesData: SalesDataService) {
    this.initForm();
  }


  ngOnChanges(changes: SimpleChanges) {
    if (changes.queryExecuted) {
      this.resetShowFilter();
    }
  }


  ngOnInit() {
    this.getStatus();
  }


  onSearchClicked() {
    if (this.form.valid) {
      this.appStatus.canUserContinue().subscribe(x => x ? this.emitSearchClicked() : null );
    }
  }


  onShowFiltersClicked() {
    this.showFilters = !this.showFilters;
  }


  onClearFilters() {
    this.form.reset();
    const payload = { query: this.getFormData() };
    sendEvent(this.pickingsFilterEvent, PickingsFilterEventType.CLEAR_CLICKED, payload);
  }


  private initForm() {
    const fb = new FormBuilder();

    this.form = fb.group({
      status: [null],
      customer: [null],
      keywords: [''],
      shippingMethod: [null],
      shippingStatus: [null],
      period: [null],
    });
  }


  private resetShowFilter() {
    if (this.queryExecuted) {
      this.showFilters = false;
    }
  }


  private emitSearchClicked() {
    const payload = { query: this.getFormData() };
    sendEvent(this.pickingsFilterEvent, PickingsFilterEventType.SEARCH_CLICKED, payload);
  }


  private getFormData(): PackagingQuery {
    const query: PackagingQuery = {
      queryType: OrdersQueryType.SalesPacking,
      keywords: this.form.value.keywords ?? null,
      fromDate: !!this.form.value.period?.fromDate ? this.form.value.period?.fromDate : null,
      toDate: !!this.form.value.period?.toDate ? this.form.value.period?.toDate : null,
      status: this.form.value.status ?? null,
      shippingMethod: this.form.value.shippingMethod ?? null,
      customerUID: this.form.value.customer?.uid ?? null,
      shippingStatus: this.form.value.shippingStatus ?? null,
    };

    return query;
  }


  private getStatus() {
    this.isLoading = true;

    this.salesData.getOrderStatusForPacking()
      .firstValue()
      .then(x => this.statusList = x)
      .finally(() => this.isLoading = false);
  }

}
