/**
 * @license
 * Copyright (c) La Vía Óntica SC, Ontica LLC and contributors. All rights reserved.
 *
 * See LICENSE.txt in the project root for complete license information.
 */

import { Router } from '@angular/router';

import { of } from 'rxjs';

import { ApplicationAlertsService, ApplicationMessageService, EmpObservable } from '@app/core';

import { CLIENT_SIDE_ERROR_MESSAGE } from './error-messages';

import { ErrorMessageService } from './error-message.service';


describe('ErrorMessageService', () => {

  let service: ErrorMessageService;
  let router: jasmine.SpyObj<Router>;
  let appMessage: jasmine.SpyObj<ApplicationMessageService>;
  let appAlerts: jasmine.SpyObj<ApplicationAlertsService>;


  beforeEach(() => {
    router = jasmine.createSpyObj('Router', ['navigateByUrl']);
    appMessage = jasmine.createSpyObj('ApplicationMessageService', ['isOpen', 'showError']);
    appAlerts = jasmine.createSpyObj('ApplicationAlertsService', ['handleOutdatedApp']);

    appMessage.isOpen.and.returnValue(false);
    appMessage.showError.and.returnValue(new EmpObservable<void>(of(undefined)));

    service = new ErrorMessageService(router, appMessage, appAlerts);

    spyOn(console, 'log');
  });


  it('routes chunk loading errors to the outdated application alert', () => {
    service.handleClientSideError(new Error('Loading chunk 2 failed'));

    expect(appAlerts.handleOutdatedApp).toHaveBeenCalled();
    expect(appMessage.showError).not.toHaveBeenCalled();
  });


  it('keeps displaying the regular client error for other errors', () => {
    service.handleClientSideError(new Error('Unexpected client error'));

    expect(appAlerts.handleOutdatedApp).not.toHaveBeenCalled();
    expect(appMessage.showError).toHaveBeenCalledWith(CLIENT_SIDE_ERROR_MESSAGE);
  });

});
