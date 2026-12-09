/**
 * @license
 * Copyright (c) La Vía Óntica SC, Ontica LLC and contributors. All rights reserved.
 *
 * See LICENSE.txt in the project root for complete license information.
 */

import { NgModule } from '@angular/core';

import { STATE_HANDLERS } from '@app/core/presentation/presentation.state';

import { MainLayoutPresentationHandler } from './main-layout/main-layout.presentation.handler';

import { AppAlertsPresentationHandler } from './app-data/app-alerts.presentation.handler';
import { AppStatusPresentationHandler } from './app-data/app-status.presentation.handler';

import { AccessControlPresentationHandler } from './security-management/access-control.presentation.handler';

import { CataloguesPresentationHandler } from './trade/catalogues.presentation.handler';

import { InventaryPresentationHandler } from './trade/inventary.presentation.handler';

import { MoneyAccountsPresentationHandler } from './trade/money-accounts.presentation.handler';


@NgModule({

  providers: [
    MainLayoutPresentationHandler,
    AppAlertsPresentationHandler,
    AppStatusPresentationHandler,
    AccessControlPresentationHandler,
    CataloguesPresentationHandler,
    InventaryPresentationHandler,
    MoneyAccountsPresentationHandler,

    { provide: STATE_HANDLERS, useExisting: MainLayoutPresentationHandler, multi: true },
    { provide: STATE_HANDLERS, useExisting: AppAlertsPresentationHandler, multi: true },
    { provide: STATE_HANDLERS, useExisting: AppStatusPresentationHandler, multi: true },
    { provide: STATE_HANDLERS, useExisting: AccessControlPresentationHandler, multi: true },
    { provide: STATE_HANDLERS, useExisting: CataloguesPresentationHandler, multi: true },
    { provide: STATE_HANDLERS, useExisting: InventaryPresentationHandler, multi: true },
    { provide: STATE_HANDLERS, useExisting: MoneyAccountsPresentationHandler, multi: true },
  ]

})
export class StateHandlersModule { }
