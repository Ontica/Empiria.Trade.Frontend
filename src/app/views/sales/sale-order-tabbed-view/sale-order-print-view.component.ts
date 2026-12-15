/**
 * @license
 * Copyright (c) La Vía Óntica SC, Ontica LLC and contributors. All rights reserved.
 *
 * See LICENSE.txt in the project root for complete license information.
 */

import { Component, Input, OnChanges } from '@angular/core';

import { MessageBoxService } from '@app/shared/services';

import { SalesDataService } from '@app/data-services';

@Component({
  selector: 'emp-trade-sale-order-print-view',
  templateUrl: './sale-order-print-view.component.html',
})
export class SaleOrderPrintViewComponent implements OnChanges {

  @Input() orderUID: string = '';

  fileUrl = '';

  isLoading = false;

  hasError = false;


  constructor(private salesData: SalesDataService, private messageBox: MessageBoxService) {}


  ngOnChanges() {
    this.resetData();
    this.getDataForPrint();
  }

  get displayControls(): boolean {
    return !this.hasError;
  }


  onFileError() {
    this.hasError = true;
  }


  onGenerateBillClicked() {
    this.messageBox.showInDevelopment('Generar factura');
  }


  private getDataForPrint() {
    if (!this.orderUID) {
      return;
    }

    this.isLoading = true;

    this.salesData.getOrderForPrint(this.orderUID)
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
