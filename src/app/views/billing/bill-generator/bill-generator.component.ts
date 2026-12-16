/**
 * @license
 * Copyright (c) La Vía Óntica SC, Ontica LLC and contributors. All rights reserved.
 *
 * See LICENSE.txt in the project root for complete license information.
 */

import { Component, EventEmitter, Input, OnChanges, Output } from '@angular/core';

import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';

import { DateString, EventInfo, Identifiable } from '@app/core';

import { FormHelper, sendEvent } from '@app/shared/utils';

import { SkipIf } from '@app/shared/decorators';

import { MessageBoxService } from '@app/shared/services';

import { BillFields, EmptySaleOrderData, SaleOrderData } from '@app/models';


export enum BillGeneratorEventType {
  CLOSE_MODAL_CLICKED = 'BillGeneratorComponent.Event.CloseButtonClicked',
  GENERATED           = 'BillGeneratorComponent.Event.BillGenerated',
}

interface BillGeneratorFormModel extends FormGroup<{
  orderNumber: FormControl<string>;
  orderTime: FormControl<DateString>;
  orderTotal: FormControl<number>;
  customerName: FormControl<string>;
  rfc: FormControl<string>;
  nombreRazonSocial: FormControl<string>;
  codigoPostalFiscal: FormControl<string>;
  regimenFiscal: FormControl<string>;
  usoCFDI: FormControl<string>;
  correoElectronico: FormControl<string>;
  metodoPago: FormControl<string>;
  formaPago: FormControl<string>;
}> { }

@Component({
  selector: 'emp-ng-bill-generator',
  templateUrl: './bill-generator.component.html',
})
export class BillGeneratorComponent implements OnChanges {

  @Input() orderData: SaleOrderData = EmptySaleOrderData;

  @Output() billGeneratorEvent = new EventEmitter<EventInfo>();

  form: BillGeneratorFormModel;

  formHelper = FormHelper;

  submitted = false;

  regimenFiscalList: Identifiable[] = [];

  usoCFDIList: Identifiable[] = [];

  metodoPagoList: Identifiable[] = [];

  formaPagoList: Identifiable[] = [];


  constructor(private messageBox: MessageBoxService) {
    this.initForm();
  }


  ngOnChanges() {
    this.setOrderData();
  }


  onCloseButtonClicked() {
    sendEvent(this.billGeneratorEvent, BillGeneratorEventType.CLOSE_MODAL_CLICKED);
  }


  @SkipIf('submitted')
  onSubmitButtonClicked() {
    if (this.formHelper.isFormReadyAndInvalidate(this.form)) {
      const dataFields = this.getFormData();
      this.generateBill(dataFields);
    }
  }


  private initForm() {
    const fb = new FormBuilder();

    this.form = fb.group({
      orderNumber: [''],
      orderTime: [null as DateString],
      orderTotal: [0],
      customerName: [''],
      rfc: ['', [Validators.required, Validators.pattern(/^([A-ZÑ&]{3,4})\d{6}[A-Z0-9]{3}$/i)]],
      nombreRazonSocial: ['', [Validators.required, Validators.pattern(/\S/)]],
      codigoPostalFiscal: ['', [Validators.required, Validators.pattern(/^\d{5}$/)]],
      regimenFiscal: ['', Validators.required],
      usoCFDI: ['', Validators.required],
      correoElectronico: ['', [Validators.required, Validators.email]],
      metodoPago: ['', Validators.required],
      formaPago: ['', Validators.required],
    });

    this.validateDisabledFields();
  }


  private validateDisabledFields() {
    FormHelper.setDisableControl(this.form.controls.orderNumber);
    FormHelper.setDisableControl(this.form.controls.orderTime);
    FormHelper.setDisableControl(this.form.controls.orderTotal);
    FormHelper.setDisableControl(this.form.controls.customerName);
  }


  private setOrderData() {
    this.form.patchValue({
      orderNumber: this.orderData?.orderNumber ?? '',
      orderTime: this.orderData?.orderTime ?? '',
      orderTotal: this.orderData?.orderTotal ?? 0,
      customerName: this.orderData?.customer?.name ?? '',
    });
  }


  private getFormData(): BillFields {
    const formModel = this.form.getRawValue();

    const data: BillFields = {
      rfc: formModel.rfc ?? '',
      nombreRazonSocial: formModel.nombreRazonSocial ?? '',
      codigoPostalFiscal: formModel.codigoPostalFiscal ?? '',
      regimenFiscal: formModel.regimenFiscal ?? '',
      usoCFDI: formModel.usoCFDI ?? '',
      correoElectronico: formModel.correoElectronico ?? '',
      metodoPago: formModel.metodoPago ?? '',
      formaPago: formModel.formaPago ?? '',
    };

    return data;
  }


  private generateBill(dataFields: BillFields) {
    this.submitted = true;

    setTimeout(() => {
      this.messageBox.showInDevelopment('Generar factura', dataFields);
      this.submitted = false;
    }, 500);
  }

}
