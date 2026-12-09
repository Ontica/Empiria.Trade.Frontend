/**
 * @license
 * Copyright (c) La Vía Óntica SC, Ontica LLC and contributors. All rights reserved.
 *
 * See LICENSE.txt in the project root for complete license information.
 */

import {
  APP_CONFIG,
  APP_LAYOUTS,
  APP_VIEWS,
  BASE_APP_LAYOUTS,
  BASE_DEFAULT_ROUTE,
  BASE_ROUTES_LIST,
  DEFAULT_PATH,
  DEFAULT_ROUTE,
  resolvePermissionsByProfile,
  ROUTES_LIST,
} from './data';


describe('Trade product profile', () => {
  it('keeps the complete Trade configuration with the Full profile', () => {
    const permissions = ['module-ventas', 'route-ventas-pedidos', 'custom-permission'];

    expect(APP_CONFIG.productProfile.key).toBe('Full');
    expect(APP_LAYOUTS).toEqual(BASE_APP_LAYOUTS);
    expect(APP_VIEWS).toEqual(BASE_APP_LAYOUTS.reduce((views, layout) => views.concat(layout.views), []));
    expect(ROUTES_LIST).toEqual(BASE_ROUTES_LIST);
    expect(DEFAULT_ROUTE).toBe(BASE_DEFAULT_ROUTE);
    expect(DEFAULT_PATH).toBe(BASE_DEFAULT_ROUTE.fullpath);
    expect(resolvePermissionsByProfile(permissions)).toBe(permissions);
  });
});
