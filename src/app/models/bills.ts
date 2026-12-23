/**
 * @license
 * Copyright (c) La Vía Óntica SC, Ontica LLC and contributors. All rights reserved.
 *
 * See LICENSE.txt in the project root for complete license information.
 */

import { DateString, Empty, Identifiable } from '@app/core';

import { BaseActions } from './base/explorer-data';

import { FileResource } from './base/files';

import { HistoryEntry } from './history';

import { SaleOrderData } from './sales-orders';


export interface CustomerBillingData {
  rfc: string;
  nombreRazonSocial: string;
  codigoPostalFiscal: string;
  regimenFiscal: string;
  usoCFDI: string;
  metodoPago: string;
  formaPago: string;
  email: string;
}


export const EmptyCustomerBillingData: CustomerBillingData = {
  rfc: '',
  nombreRazonSocial: '',
  codigoPostalFiscal: '',
  regimenFiscal: '',
  usoCFDI: '',
  metodoPago: '',
  formaPago: '',
  email: '',
};


export enum BillsStatus {
  Pending   = 'Pending',
  Validated = 'Validated',
  Issued    = 'Issued',
  Payed     = 'Payed',
  Canceled  = 'Canceled',
  Deleted   = 'Deleted',
}


export const BillsStatusList: Identifiable<BillsStatus>[] = [
  { uid: BillsStatus.Pending,   name: 'Pendiente' },
  { uid: BillsStatus.Validated, name: 'Validada' },
  { uid: BillsStatus.Issued,    name: 'Emitida' },
  { uid: BillsStatus.Payed,     name: 'Pagada' },
  { uid: BillsStatus.Canceled,  name: 'Cancelada' },
  { uid: BillsStatus.Deleted,   name: 'Eliminada' },
];


export enum BillQueryDateType {
  Emission     = 'Emission',
  Payment      = 'Payment',
  Recording    = 'Recording',
  Verification = 'Verification',
  Cancelation  = 'Cancelation',
}


export const BillQueryDateTypesList: Identifiable<BillQueryDateType>[] = [
  { uid: BillQueryDateType.Emission,     name: 'Fecha de emisión' },
  { uid: BillQueryDateType.Payment,      name: 'Fecha de pedido' },
  { uid: BillQueryDateType.Recording,    name: 'Fecha de registro' },
  { uid: BillQueryDateType.Verification, name: 'Fecha de verificación' },
  { uid: BillQueryDateType.Cancelation,  name: 'Fecha de cancelación' },
];


export interface BillsQuery {
  managedByUID: string;
  status: BillsStatus;
  billTypeUID: string;
  billCategoryUID: string;
  keywords: string;
  conceptsKeywords: string;
  tags: string[];
  billDateType: BillQueryDateType;
  fromDate: DateString;
  toDate: DateString;
}


export interface BillDescriptor {
  uid: string;
  billNo: string;
  billTypeName: string;
  categoryName: string;
  total: number;
  baseEntityNo: string;
  baseEntityTypeName: string;
  baseEntityName: string;
  issuedByName: string;
  issuedToName: string;
  issueDate: DateString;
  statusName: string;
}


export interface BillFields {
  rfc: string;
  nombreRazonSocial: string;
  codigoPostalFiscal: string;
  regimenFiscal: string;
  usoCFDI: string;
  metodoPago: string;
  formaPago: string;
  email: string;
}


export interface BillHolder {
  bill: Bill;
  concepts: BillConcept[];
  baseEntity: SaleOrderData;
  relatedBills: BillsStructure;
  documents: Document[];
  history: HistoryEntry[];
  actions: BillActions;
}


export interface Bill {
  uid: string;
  billType: Identifiable;
  billNo: string;
  name: string;
  currencyCode: string;
  subtotal: number;
  discount: number;
  total: number;
  files: FileResource[];
  managedBy: Identifiable;
  category: Identifiable;
  issueDate: DateString;
  issuedBy: Identifiable;
  issuedTo: Identifiable;
  postedBy: Identifiable;
  postingTime: DateString;
  status: Identifiable;
}


export interface BillActions extends BaseActions {
  canEditRelatedBills: boolean;
  displayRelatedBills: boolean;
}


export interface BillsStructure {
  bills: Bill[],
  subtotal: number;
  discounts: number;
  total: number;
}


export interface BillConcept {
  uid: string;
  product: Identifiable;
  description: string;
  quantity: number;
  unitPrice: number;
  discount: number;
  subtotal: number;
  postedBy: Identifiable;
  postingTime: DateString;
  taxEntries: BillTaxEntry[];
}


export interface BillTaxEntry {
  uid: string;
  taxMethod: Identifiable<BillTaxMethod>;
  taxFactorType: Identifiable<BillTaxFactorType>;
  factor: number;
  baseAmount: number;
  total: number;
  postedBy: Identifiable;
  postingTime: DateString;
  status: Identifiable;
}


export enum BillTaxMethod {
  Traslado = 'Traslado',
  Retencion = 'Retencion'
}


export enum BillTaxFactorType {
  Cuota = 'Cuota',
  Tasa = 'Tasa',
}


export function mapBillDescriptorFromBill(holder: BillHolder): BillDescriptor {
  return {
    uid: holder.bill.uid,
    billNo: holder.bill.billNo,
    billTypeName: holder.bill.billType.name,
    categoryName: holder.bill.category.name,
    total: holder.bill.total,
    baseEntityNo: holder.baseEntity.orderNumber,
    baseEntityTypeName: 'Pedido',
    baseEntityName: holder.baseEntity.orderNumber,
    issuedByName: holder.bill.issuedBy.name,
    issuedToName: holder.bill.issuedTo.name,
    issueDate: holder.bill.issueDate,
    statusName: holder.bill.status.name,
  };
}


export const EmptyBillsQuery: BillsQuery = {
  billTypeUID: '',
  billCategoryUID: '',
  managedByUID: '',
  keywords: '',
  conceptsKeywords: '',
  tags: [],
  billDateType: null,
  fromDate: '',
  toDate: '',
  status: null,
};


export const EmptyBill: Bill = {
  uid: '',
  category: Empty,
  billType: Empty,
  billNo: '',
  name: '',
  currencyCode: '',
  subtotal: 0,
  discount: 0,
  total: 0,
  files: [],
  managedBy: Empty,
  issueDate: '',
  issuedBy: Empty,
  issuedTo: Empty,
  postedBy: Empty,
  postingTime: '',
  status: Empty,
};


export const EmptyBillsStructure: BillsStructure = {
  bills: [],
  subtotal: null,
  discounts: null,
  total: null,
};


export const EmptyBillActions: BillActions = {
  canUpdate: false,
  canDelete: false,
  canEditDocuments: false,
  canEditRelatedBills: false,
  displayRelatedBills: false,
};


export const EmptyBillHolder: BillHolder = {
  bill: EmptyBill,
  concepts: [],
  baseEntity: null,
  relatedBills: EmptyBillsStructure,
  documents: [],
  history: [],
  actions: EmptyBillActions,
};
