/**
 * @license
 * Copyright (c) La Vía Óntica SC, Ontica LLC and contributors. All rights reserved.
 *
 * See LICENSE.txt in the project root for complete license information.
 */

import { Directive, ElementRef, HostListener, Input, Optional } from '@angular/core';

import { NgControl } from '@angular/forms';


const INVALID_CHARACTERS = /[^0-9\/-]/g;

const DEFAULT_MAX_LENGTH = 12;


@Directive({
  selector: 'input[empNgReferenceNumber]'
})
export class EmpReferenceNumberDirective {

  @Input()
  set empNgReferenceNumberLength(value: number | string) {
    this.setMaxLength(value);
  }

  private maxLength = DEFAULT_MAX_LENGTH;


  constructor(private el: ElementRef,
              @Optional() private control: NgControl) { }


  @HostListener('input', ['$event']) onInputChange(event) {
    const initialValue = this.el.nativeElement.value;
    const formattedValue = initialValue.replace(INVALID_CHARACTERS, '').slice(0, this.maxLength);
    this.setValue(formattedValue);

    if (initialValue !== this.el.nativeElement.value) {
      event.stopPropagation();
    }
  }


  private setValue(value: string) {
    if (this.control?.control) {
      this.control.control.setValue(value);
    } else {
      this.el.nativeElement.value = value;
    }
  }


  private setMaxLength(value: number | string) {
    const length = Number(value);
    this.maxLength = Number.isFinite(length) && length > 0 ? Math.floor(length) : DEFAULT_MAX_LENGTH;
  }

}
