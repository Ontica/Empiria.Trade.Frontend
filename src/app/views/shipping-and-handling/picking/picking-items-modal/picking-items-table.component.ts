/**
 * @license
 * Copyright (c) La Vía Óntica SC, Ontica LLC and contributors. All rights reserved.
 *
 * See LICENSE.txt in the project root for complete license information.
 */

import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';

import { MatTableDataSource } from '@angular/material/table';

import { Assertion } from '@app/core';

import { PickingItemLocation } from '@app/models';

import { GalleryImage } from '@app/shared/components/gallery/gallery.component';


@Component({
  selector: 'emp-trade-picking-items-table',
  templateUrl: './picking-items-table.component.html',
})
export class PickingItemsTableComponent implements OnChanges {

  @Input() items: PickingItemLocation[] = [];

  displayedColumns = ['image', 'product', 'attributes', 'quantity', 'locations'];

  dataSource = new MatTableDataSource<PickingItemLocation>();

  imageSelected: GalleryImage = null;


  ngOnChanges(changes: SimpleChanges) {
    if (changes.items) {
      this.dataSource = new MatTableDataSource(this.items);
    }
  }


  get hasItems(): boolean {
    return this.items.length > 0;
  }


  onProductImageClicked(event: { imageUrl: string; imageName: string }) {
    Assertion.assertValue(event.imageUrl, 'event.imageUrl');
    Assertion.assertValue(event.imageName, 'event.imageName');

    this.imageSelected = {
      url: event.imageUrl,
      name: event.imageName,
    };
  }

}
