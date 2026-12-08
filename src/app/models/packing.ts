/**
 * @license
 * Copyright (c) La Vía Óntica SC, Ontica LLC and contributors. All rights reserved.
 *
 * See LICENSE.txt in the project root for complete license information.
 */

import { clone } from '@app/shared/utils';

import { DateString } from '@app/core';

import { Presentation, Product, Vendor } from './product';

import { EmptyInventoryPicking, InventoryPicking } from './inventory-orders';

import { EmptySaleOrderData, SaleOrderData, SaleOrderItem, OrderItemData } from './sales-orders';

import { OrdersQuery } from './orders';


export interface PackagingQuery extends OrdersQuery {
  queryType: string;
  keywords: string;
  fromDate: DateString;
  toDate: DateString;
  status: string;
  shippingMethod: string;
  customerUID: string;
  shippingStatus: string;
}


export interface PackagingDescriptor {
  pickingUID: string;
  orderUID: string;
  orderNumber: string;
  pickingNumber: string;
  weight: number;
  totalPackages: number;
  orderTime: DateString;
  customerName: string;
  salesAgentName: string;
  supplierName: string;
  orderTotal: number;
  statusName: string;
}


export interface PackagingHolder {
  orderData: SaleOrderData;
  items: PickingItemLocation[];
  packing: Packing;
  actions: PackagingActions;
}


export interface Packing {
  picking: InventoryPicking;
  data: PackingData;
  packagedItems: PackingItem[];
  missingItems: MissingItem[];
}


export interface PackagingActions {
  can: {
    editPicking: boolean;
    editPacking: boolean;
    closePacking: boolean;
  };
  show: {
    pickingData: boolean;
    packingData: boolean;
  };
}


export interface PackingData extends PackagingTotals {
  totalPackages: number;
  totalWeight: number;
  totalVolume: number;
  packingTypesData: PackingTypeData[];
}


export interface PackagingTotals {
  ordersCount?: number;
  ordersTotal?: number;

  totalPackages: number;
  totalWeight: number;
  totalVolume: number;
}


export interface PackingTypeData {
  packageTypeUID: string;
  packageTypeName: string;
  packages: number;
}


export interface PackingItem {
  uid: string;
  orderUID: string;
  packageID: string;
  packageTypeUID: string;
  packageTypeName: string;
  orderItems: PackingOrderItem[];
}


export interface PackingItemFields {
  pickingUID: string;
  packageID: string;
  packageTypeUID: string;
}


export interface PackingOrderItem {
  uid: string;
  orderItemUID: string;
  product: Product;
  presentation: Presentation;
  vendor: Vendor;
  warehouse: Warehouse;
  warehouseBin: WarehouseBin;
  quantity: number;
}


export interface PickingItemLocation extends OrderItemData {
  orderItemUID: string;
  product: Product;
  presentation: Presentation;
  vendor: Vendor;
  quantity: number;

  warehouses: Warehouse[];
  warehouseBins: WarehouseBin[];
}


export interface MissingItem extends OrderItemData {
  orderItemUID: string;
  product: Product;
  presentation: Presentation;
  vendor: Vendor;
  quantity: number;

  warehouses: Warehouse[];
  warehouseBins: WarehouseBin[];
}


export interface PackingOrderItemFields {
  orderItemUID: string;
  warehouseBinUID: string;
  warehouseUID?: string;
  quantity: number;
}


export interface Warehouse {
  uid: string;
  code: string;
  name: string;
  stock?: number;
}


export interface WarehouseBin {
  uid: string;
  name: string;
  warehouseName:string;
  stock?: number;
}


export const EmptyPackagingTotals: PackagingTotals = {
  totalPackages: 0,
  totalWeight: 0,
  totalVolume: 0,
}


export const EmptyPackingData: PackingData = {
  totalPackages: 0,
  totalWeight: 0,
  totalVolume: 0,
  packingTypesData: [],
};


export const EmptyPacking: Packing = {
  picking: EmptyInventoryPicking,
  data: EmptyPackingData,
  packagedItems: [],
  missingItems: [],
}


export const EmptyPackagingActions: PackagingActions = {
  can: {
    editPicking: false,
    editPacking: false,
    closePacking: false,
  },
  show: {
    pickingData: false,
    packingData: false,
  },
};


export function EmptyPackagingHolder(): PackagingHolder {

  return clone<PackagingHolder>({
    orderData: EmptySaleOrderData,
    items: [],
    packing: EmptyPacking,
    actions: EmptyPackagingActions,
  });

}


export function mapPackagingDescriptorFromPackagingHolder(data: PackagingHolder): PackagingDescriptor {
  return {
    pickingUID: data.packing.picking.uid,
    orderUID: data.orderData.uid,
    orderNumber: data.orderData.orderNumber,
    pickingNumber: data.packing.picking.orderNo,
    weight: data.packing.data.totalWeight,
    totalPackages: data.packing.data.totalPackages,
    orderTime: data.orderData.orderTime,
    customerName: data.orderData.customer.name,
    salesAgentName: data.orderData.salesAgent.name,
    supplierName: data.orderData.supplier.name,
    orderTotal: 0,
    statusName: data.orderData.statusName,
  };
}
