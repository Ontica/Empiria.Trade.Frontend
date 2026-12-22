/**
 * @license
 * Copyright (c) La Vía Óntica SC, Ontica LLC and contributors. All rights reserved.
 *
 * See LICENSE.txt in the project root for complete license information.
 */

import { Injectable } from '@angular/core';

import { EmpObservable } from '@app/core';

import { AbstractPresentationHandler, StateValues } from '@app/core/presentation/presentation.handler';

import { CataloguesDataService } from '@app/data-services';


export enum SelectorType {
  CURRENCIES             = 'Trade.Catalogues.Selector.Currencies.List',
  SAT_REGIMENES_FISCALES = 'Trade.Catalogues.Selector.SATRegimenesFiscales.List',
  SAT_USOS_CFDI          = 'Trade.Catalogues.Selector.SATUsosCFDI.List',
  SAT_METODOS_PAGO       = 'Trade.Catalogues.Selector.SATMetodosPago.List',
  SAT_FORMAS_PAGO        = 'Trade.Catalogues.Selector.SATFormasPago.List',
}


const initialState: StateValues = [
  { key: SelectorType.CURRENCIES, value: [] },
  { key: SelectorType.SAT_REGIMENES_FISCALES, value: [] },
  { key: SelectorType.SAT_USOS_CFDI, value: [] },
  { key: SelectorType.SAT_METODOS_PAGO, value: [] },
  { key: SelectorType.SAT_FORMAS_PAGO, value: [] },
];


@Injectable()
export class CataloguesPresentationHandler extends AbstractPresentationHandler {

  constructor(private data: CataloguesDataService) {
    super({
      initialState,
      selectors: SelectorType,
    });
  }


  select<U>(selectorType: SelectorType, params?: any): EmpObservable<U> {
    switch (selectorType) {

      case SelectorType.CURRENCIES: {
        const provider = () => this.data.getCurrencies();

        return super.selectFirst<U>(selectorType, provider);
      }

      case SelectorType.SAT_REGIMENES_FISCALES: {
        const provider = () => this.data.getRegimenesFiscales();

        return super.selectFirst<U>(selectorType, provider);
      }

      case SelectorType.SAT_USOS_CFDI: {
        const provider = () => this.data.getUsosCFDI();

        return super.selectFirst<U>(selectorType, provider);
      }

      case SelectorType.SAT_METODOS_PAGO: {
        const provider = () => this.data.getMetodosPago();

        return super.selectFirst<U>(selectorType, provider);
      }

      case SelectorType.SAT_FORMAS_PAGO: {
        const provider = () => this.data.getFormasPago();

        return super.selectFirst<U>(selectorType, provider);
      }

      default:
        return super.select<U>(selectorType, params);
    }
  }

}
