/**
 * @license
 * Copyright (c) La Vía Óntica SC, Ontica LLC and contributors. All rights reserved.
 *
 * See LICENSE.txt in the project root for complete license information.
 */

import { Injectable } from '@angular/core';

import { Assertion, EmpObservable, HttpService, Identifiable } from '@app/core';

import { PackingOrderItemField, PackingItemFields, SaleOrderHolder, InventoryOrderFields, PackagingQuery,
         PackagingHolder, PackagingDescriptor } from '@app/models';


@Injectable()
export class PackagingDataService {

  constructor(private http: HttpService) { }


  getPackageType(): EmpObservable<Identifiable[]> {
    const path = 'v4/trade/sales/packing/package-types';

    return this.http.get<Identifiable[]>(path);
  }


  searchPickings(query: PackagingQuery): EmpObservable<PackagingDescriptor[]> {
    Assertion.assertValue(query, 'query');

    const path = 'v4/trade/orders/picking/search';

    return this.http.post<PackagingDescriptor[]>(path, query);
  }


  getPicking(pickingUID: string): EmpObservable<PackagingHolder> {
    Assertion.assertValue(pickingUID, 'pickingUID');

    const path = `v4/trade/orders/pickings/${pickingUID}`;

    return this.http.get<PackagingHolder>(path);
  }


  updateOrderPicking(orderUID: string,
                     dataFields: InventoryOrderFields): EmpObservable<SaleOrderHolder> {
    Assertion.assertValue(orderUID, 'orderUID');
    Assertion.assertValue(dataFields, 'dataFields');

    const path = `v4/trade/sales/packing/${orderUID}/picking`;

    return this.http.put<SaleOrderHolder>(path, dataFields);
  }


  createPackingItem(orderUID: string,
                    dataFields: PackingItemFields): EmpObservable<SaleOrderHolder> {
    Assertion.assertValue(orderUID, 'orderUID');
    Assertion.assertValue(dataFields, 'dataFields');

    const path = `v4/trade/sales/packing/${orderUID}/packing-item`;

    return this.http.post<SaleOrderHolder>(path, dataFields);
  }


  updatePackingItem(orderUID: string,
                    packingItemUID: string,
                    dataFields: PackingItemFields): EmpObservable<SaleOrderHolder> {
    Assertion.assertValue(orderUID, 'orderUID');
    Assertion.assertValue(packingItemUID, 'packingItemUID');
    Assertion.assertValue(dataFields, 'dataFields');


    const path = `v4/trade/sales/packing/${orderUID}/packing-item/${packingItemUID}`;

    return this.http.put<SaleOrderHolder>(path, dataFields);
  }


  deletePackingItem(orderUID: string,
                    packingItemUID: string): EmpObservable<SaleOrderHolder> {
    Assertion.assertValue(packingItemUID, 'packingItemUID');

    const path = `v4/trade/sales/packing/${orderUID}/packing-item/${packingItemUID}`;

    return this.http.delete<SaleOrderHolder>(path);
  }


  createPackingItemEntry(orderUID: string,
                         packingItemUID: string,
                         entryFields: PackingOrderItemField): EmpObservable<SaleOrderHolder> {
    Assertion.assertValue(orderUID, 'orderUID');
    Assertion.assertValue(packingItemUID, 'packingItemUID');
    Assertion.assertValue(entryFields, 'entryFields');

    const path = `v4/trade/sales/packing/${orderUID}/packing-item/${packingItemUID}`;

    return this.http.post<SaleOrderHolder>(path, entryFields);
  }


  removePackingItemEntry(orderUID: string,
                         packingItemUID: string,
                         packingItemEntryUID: string): EmpObservable<SaleOrderHolder> {
    Assertion.assertValue(orderUID, 'orderUID');
    Assertion.assertValue(packingItemUID, 'packingItemUID');
    Assertion.assertValue(packingItemEntryUID, 'packingItemEntryUID');

    const path = `v4/trade/sales/packing/${orderUID}/packing-item/` +
      `${packingItemUID}/${packingItemEntryUID}`;

    return this.http.delete<SaleOrderHolder>(path);
  }

}
