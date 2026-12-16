/**
 * @license
 * Copyright (c) La Vía Óntica SC, Ontica LLC and contributors. All rights reserved.
 *
 * See LICENSE.txt in the project root for complete license information.
 */

import { DateString, Identifiable } from '@app/core';

import { FileResource, FileTypeAllowed } from './base/files';


export type DocumentsEntityTypes = 'sales-orders' | 'bills';


export interface Document {
  uid: string;
  name: string;
  documentNo: string;
  documentCategory: Identifiable;
  documentProduct: Identifiable;
  documentDate: DateString;
  description: string;
  postingTime: DateString;
  lastUpdateTime: DateString;
  tags: string[];
  file: FileResource;
  status: Identifiable;
  canDelete: boolean;
}


export interface DocumentFields {
  documentProductUID: string;
  name: string;
  total: number;
  documentNumber: string;
}


export interface DocumentCategory extends Identifiable {
  uid: string;
  name: string;
  products: DocumentProduct[];
}


export interface DocumentProduct {
  uid: string;
  name: string;
  fileType: FileTypeAllowed;
  applicationContentType: string;
  description: string,
  isCFDI: boolean;
}


export function getEntityModule(entityType: DocumentsEntityTypes): string {
  switch (entityType) {
    case 'sales-orders': return 'v4/trade/sales/orders';
    case 'bills': return 'v2/billing-management/bills';
    default: return '';
  }
}
