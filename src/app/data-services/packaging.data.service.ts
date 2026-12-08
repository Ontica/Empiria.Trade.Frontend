/**
 * @license
 * Copyright (c) La Vía Óntica SC, Ontica LLC and contributors. All rights reserved.
 *
 * See LICENSE.txt in the project root for complete license information.
 */

import { Injectable } from '@angular/core';

import { Assertion, EmpObservable, HttpService, Identifiable } from '@app/core';

import { PackingOrderItemFields, PackingItemFields, InventoryOrderFields, PackagingQuery, PackagingHolder,
         PackagingDescriptor } from '@app/models';


@Injectable()
export class PackagingDataService {

  constructor(private http: HttpService) { }


  getPackageTypes(): EmpObservable<Identifiable[]> {
    const path = 'v4/trade/orders/pickings/package-types';

    return this.http.get<Identifiable[]>(path);
  }


  searchPickings(query: PackagingQuery): EmpObservable<PackagingDescriptor[]> {
    Assertion.assertValue(query, 'query');

    const path = 'v4/trade/orders/pickings/search';

    return this.http.post<PackagingDescriptor[]>(path, query);
  }


  getPicking(pickingUID: string): EmpObservable<PackagingHolder> {
    Assertion.assertValue(pickingUID, 'pickingUID');

    const path = `v4/trade/orders/pickings/${pickingUID}`;

    return this.http.get<PackagingHolder>(path);
  }


  updatePicking(pickingUID: string,
                dataFields: InventoryOrderFields): EmpObservable<PackagingHolder> {
    Assertion.assertValue(pickingUID, 'pickingUID');
    Assertion.assertValue(dataFields, 'dataFields');

    const path = `v4/trade/orders/pickings/${pickingUID}`;

    return this.http.put<PackagingHolder>(path, dataFields);
  }


  supplyPicking(pickingUID: string): EmpObservable<PackagingHolder> {
    Assertion.assertValue(pickingUID, 'pickingUID');

    const path = `v4/trade/orders/pickings/${pickingUID}/supply`;

    return this.http.post<PackagingHolder>(path);
  }


  createPackingItem(pickingUID: string,
                    dataFields: PackingItemFields): EmpObservable<PackagingHolder> {
    Assertion.assertValue(pickingUID, 'pickingUID');
    Assertion.assertValue(dataFields, 'dataFields');

    const path = `v4/trade/orders/pickings/${pickingUID}/packing-items`;

    return this.http.post<PackagingHolder>(path, dataFields);
  }


  updatePackingItem(pickingUID: string,
                    packingItemUID: string,
                    dataFields: PackingItemFields): EmpObservable<PackagingHolder> {
    Assertion.assertValue(pickingUID, 'pickingUID');
    Assertion.assertValue(packingItemUID, 'packingItemUID');
    Assertion.assertValue(dataFields, 'dataFields');


    const path = `v4/trade/orders/pickings/${pickingUID}/packing-items/${packingItemUID}`;

    return this.http.put<PackagingHolder>(path, dataFields);
  }


  deletePackingItem(pickingUID: string,
                    packingItemUID: string): EmpObservable<PackagingHolder> {
    Assertion.assertValue(pickingUID, 'pickingUID');
    Assertion.assertValue(packingItemUID, 'packingItemUID');

    const path = `v4/trade/orders/pickings/${pickingUID}/packing-items/${packingItemUID}`;

    return this.http.delete<PackagingHolder>(path);
  }


  assignPackingItemEntry(pickingUID: string,
                         packingItemUID: string,
                         dataFields: PackingOrderItemFields): EmpObservable<PackagingHolder> {
    Assertion.assertValue(pickingUID, 'pickingUID');
    Assertion.assertValue(packingItemUID, 'packingItemUID');
    Assertion.assertValue(dataFields, 'dataFields');

    const path = `v4/trade/orders/pickings/${pickingUID}/packing-items/${packingItemUID}/entries`;

    return this.http.post<PackagingHolder>(path, dataFields);
  }


  removePackingItemEntry(pickingUID: string,
                         packingItemUID: string,
                         packingItemEntryUID: string): EmpObservable<PackagingHolder> {
    Assertion.assertValue(pickingUID, 'pickingUID');
    Assertion.assertValue(packingItemUID, 'packingItemUID');
    Assertion.assertValue(packingItemEntryUID, 'packingItemEntryUID');

    const path = `v4/trade/orders/pickings/${pickingUID}/packing-items/${packingItemUID}/entries/${packingItemEntryUID}`;

    return this.http.delete<PackagingHolder>(path);
  }

}
