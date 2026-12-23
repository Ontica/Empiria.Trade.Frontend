/**
 * @license
 * Copyright (c) La Vía Óntica SC, Ontica LLC and contributors. All rights reserved.
 *
 * See LICENSE.txt in the project root for complete license information.
 */

import { Component, EventEmitter, Input, OnChanges, OnDestroy, OnInit, Output } from '@angular/core';

import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';

import { combineLatest } from 'rxjs';

import { DateString, EventInfo, Identifiable } from '@app/core';

import { PresentationLayer, SubscriptionHelper } from '@app/core/presentation';

import { CataloguesStateSelector } from '@app/presentation/exported.presentation.types';

import { FormHelper, sendEvent } from '@app/shared/utils';

import { SkipIf } from '@app/shared/decorators';

import { SalesDataService } from '@app/data-services';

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
  metodoPago: FormControl<string>;
  formaPago: FormControl<string>;
  email: FormControl<string>;
}> { }

@Component({
  selector: 'emp-ng-bill-generator',
  templateUrl: './bill-generator.component.html',
})
export class BillGeneratorComponent implements OnChanges, OnInit, OnDestroy {

  @Input() orderData: SaleOrderData = EmptySaleOrderData;

  @Output() billGeneratorEvent = new EventEmitter<EventInfo>();

  helper: SubscriptionHelper;

  form: BillGeneratorFormModel;

  formHelper = FormHelper;

  submitted = false;

  isLoading = false;

  regimenFiscalList: Identifiable[] = [];

  usoCFDIList: Identifiable[] = [];

  metodoPagoList: Identifiable[] = [];

  formaPagoList: Identifiable[] = [];


  constructor(private uiLayer: PresentationLayer,
              private salesData: SalesDataService) {
    this.helper = uiLayer.createSubscriptionHelper();
    this.initForm();
  }


  ngOnChanges() {
    this.setFormData();
  }


  ngOnInit() {
    this.loadDataLists();
  }


  ngOnDestroy() {
    this.helper.destroy();
  }


  onCloseButtonClicked() {
    sendEvent(this.billGeneratorEvent, BillGeneratorEventType.CLOSE_MODAL_CLICKED);
  }


  @SkipIf('submitted')
  onSubmitButtonClicked() {
    FormHelper.markFormControlsAsTouched(this.form);

    if (this.form.valid) {
      const dataFields = this.getFormData();
      this.generateBill(dataFields);
    }
  }


  private loadDataLists() {
    this.isLoading = true;

    combineLatest([
      this.helper.select<Identifiable[]>(CataloguesStateSelector.SAT_REGIMENES_FISCALES),
      this.helper.select<Identifiable[]>(CataloguesStateSelector.SAT_USOS_CFDI),
      this.helper.select<Identifiable[]>(CataloguesStateSelector.SAT_METODOS_PAGO),
      this.helper.select<Identifiable[]>(CataloguesStateSelector.SAT_FORMAS_PAGO),
    ])
    .subscribe(([a, b, c, d]) => {
      this.regimenFiscalList = a;
      this.usoCFDIList = b;
      this.metodoPagoList = c;
      this.formaPagoList = d;
      this.isLoading = a.length === 0;
    });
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
      email: ['', [Validators.required, Validators.email]],
      metodoPago: ['', Validators.required],
      formaPago: ['', Validators.required],
    });

    this.validateDisabledFields();
  }


  private setFormData() {
    this.form.patchValue({
      orderNumber: this.orderData?.orderNumber ?? '',
      orderTime: this.orderData?.orderTime ?? '',
      orderTotal: this.orderData?.orderTotal ?? 0,
      customerName: this.orderData?.customer?.name ?? '',

      rfc: this.orderData.customer.billingData?.rfc ?? '',
      nombreRazonSocial: this.orderData.customer.billingData?.nombreRazonSocial ?? '',
      codigoPostalFiscal: this.orderData.customer.billingData?.codigoPostalFiscal ?? '',
      regimenFiscal: this.orderData.customer.billingData?.regimenFiscal ?? '',
      usoCFDI: this.orderData.customer.billingData?.usoCFDI ?? '',
      metodoPago: this.orderData.customer.billingData?.metodoPago ?? '',
      formaPago: this.orderData.customer.billingData?.formaPago ?? '',

      email: this.orderData.customer.billingData?.email ?? '',
    });

    this.validateDisabledFields();
  }


  private validateDisabledFields() {
    FormHelper.setDisableControl(this.form.controls.orderNumber);
    FormHelper.setDisableControl(this.form.controls.orderTime);
    FormHelper.setDisableControl(this.form.controls.orderTotal);
    FormHelper.setDisableControl(this.form.controls.customerName);

    FormHelper.setDisableControl(this.form.controls.rfc, !!this.form.controls.rfc.value);
    FormHelper.setDisableControl(this.form.controls.nombreRazonSocial, !!this.form.controls.nombreRazonSocial.value);
    FormHelper.setDisableControl(this.form.controls.codigoPostalFiscal, !!this.form.controls.codigoPostalFiscal.value);
    FormHelper.setDisableControl(this.form.controls.regimenFiscal, !!this.form.controls.regimenFiscal.value);
  }


  private getFormData(): BillFields {
    const formModel = this.form.getRawValue();

    const data: BillFields = {
      rfc: formModel.rfc ?? '',
      nombreRazonSocial: formModel.nombreRazonSocial ?? '',
      codigoPostalFiscal: formModel.codigoPostalFiscal ?? '',
      regimenFiscal: formModel.regimenFiscal ?? '',
      usoCFDI: formModel.usoCFDI ?? '',
      metodoPago: formModel.metodoPago ?? '',
      formaPago: formModel.formaPago ?? '',
      email: formModel.email ?? '',
    };

    return data;
  }


  private generateBill(dataFields: BillFields) {
    this.submitted = true;

    this.salesData.generateBill(this.orderData.uid, dataFields)
      .firstValue()
      .then(x => sendEvent(this.billGeneratorEvent, BillGeneratorEventType.GENERATED, { data: x }))
      .finally(() => this.submitted = false);
  }

}
