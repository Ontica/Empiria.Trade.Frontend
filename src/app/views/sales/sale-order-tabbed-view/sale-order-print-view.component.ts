/**
 * @license
 * Copyright (c) La Vía Óntica SC, Ontica LLC and contributors. All rights reserved.
 *
 * See LICENSE.txt in the project root for complete license information.
 */

import { Component, EventEmitter, Input, OnChanges, Output } from '@angular/core';

import { Assertion, EventInfo } from '@app/core';

import { SkipIf } from '@app/shared/decorators';

import { MessageBoxService } from '@app/shared/services';

import { sendEvent } from '@app/shared/utils';

import { SalesDataService } from '@app/data-services';

import { SaleOrderData } from '@app/models';

import { BillGeneratorEventType } from '@app/views/billing/bill-generator/bill-generator.component';


export enum SaleOrderPrintViewEventType {
  BILL_GENERATED = 'SaleOrderPrintViewComponent.Event.BillGenerated',
}

@Component({
  selector: 'emp-trade-sale-order-print-view',
  templateUrl: './sale-order-print-view.component.html',
})
export class SaleOrderPrintViewComponent implements OnChanges {

  @Input() orderData: SaleOrderData;

  @Input() canGenerateBill = false;

  @Output() saleOrderPrintViewEvent = new EventEmitter<EventInfo>();

  fileUrl = '';

  isLoading = false;

  hasError = false;

  displayBillGenerator = false;


  constructor(private salesData: SalesDataService, private messageBox: MessageBoxService) {}


  ngOnChanges() {
    this.resetData();
    this.getDataForPrint();
  }

  get displayControls(): boolean {
    return !this.hasError && this.canGenerateBill;
  }


  onFileError() {
    this.hasError = true;
  }


  onGenerateBillClicked() {
    this.displayBillGenerator = true;
  }


  @SkipIf('submitted')
  onBillGeneratorEvent(event: EventInfo) {
    switch (event.type as BillGeneratorEventType) {
      case BillGeneratorEventType.CLOSE_MODAL_CLICKED:
        this.displayBillGenerator = false;
        return;
      case BillGeneratorEventType.GENERATED:
        Assertion.assertValue(event.payload, 'event.payload');
        this.displayBillGenerator = false;
        sendEvent(this.saleOrderPrintViewEvent, SaleOrderPrintViewEventType.BILL_GENERATED, event.payload);
        return;
      default:
        console.log(`Unhandled user interface event ${event.type}`);
        return;
    }
  }


  private getDataForPrint() {
    if (!this.orderData?.uid) {
      return;
    }

    this.isLoading = true;

    this.salesData.getOrderForPrint(this.orderData.uid)
      .firstValue()
      .then(x => this.fileUrl = x.url)
      .catch(() => this.onFileError())
      .finally(() => this.isLoading = false);
  }


  private resetData() {
    this.hasError = false;
    this.fileUrl = null;
  }

}
