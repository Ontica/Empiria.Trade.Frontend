/**
 * @license
 * Copyright (c) La Vía Óntica SC, Ontica LLC and contributors. All rights reserved.
 *
 * See LICENSE.txt in the project root for complete license information.
 */

import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TestBed, fakeAsync, tick } from '@angular/core/testing';

import { APP_CONFIG } from '@app/data';

import { PresentationLayer } from '../presentation';
import { AppAlertsStateAction } from '../presentation/presentation-types';

import { ApplicationVersionService } from './application-version.service';


describe('ApplicationVersionService', () => {

  let service: ApplicationVersionService;
  let httpMock: HttpTestingController;
  let presentationLayer: jasmine.SpyObj<PresentationLayer>;
  const versionUrl = new URL('version.json', document.baseURI).toString();


  beforeEach(() => {
    presentationLayer = jasmine.createSpyObj('PresentationLayer', ['dispatch']);

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        ApplicationVersionService,
        { provide: PresentationLayer, useValue: presentationLayer }
      ]
    });

    service = TestBed.inject(ApplicationVersionService);
    httpMock = TestBed.inject(HttpTestingController);
  });


  afterEach(() => {
    service.ngOnDestroy();
    httpMock.verify();
  });


  it('publishes an alert once polling detects a different version', fakeAsync(() => {
    service.initialize();
    httpMock.expectOne(versionUrl).flush({ version: 'initial' });

    tick(APP_CONFIG.versioning.checkIntervalInMinutes * 60 * 1000);

    httpMock.expectOne(request =>
      request.urlWithParams.startsWith(`${versionUrl}?t=`)
    ).flush({ version: 'updated' });

    expect(presentationLayer.dispatch)
      .toHaveBeenCalledOnceWith(AppAlertsStateAction.ADD_ALERT_VERSION, 'updated');

    tick(APP_CONFIG.versioning.checkIntervalInMinutes * 60 * 1000);
    httpMock.expectNone(request => request.urlWithParams.startsWith(`${versionUrl}?t=`));
  }));


  it('does not publish an alert when the version has not changed', fakeAsync(() => {
    service.initialize();
    httpMock.expectOne(versionUrl).flush({ version: 'current' });

    tick(APP_CONFIG.versioning.checkIntervalInMinutes * 60 * 1000);

    httpMock.expectOne(request =>
      request.urlWithParams.startsWith(`${versionUrl}?t=`)
    ).flush({ version: 'current' });

    expect(presentationLayer.dispatch).not.toHaveBeenCalled();
    service.ngOnDestroy();
  }));

});
