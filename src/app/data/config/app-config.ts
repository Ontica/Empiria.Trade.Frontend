/**
 * @license
 * Copyright (c) La Vía Óntica SC, Ontica LLC and contributors. All rights reserved.
 *
 * See LICENSE.txt in the project root for complete license information.
 */

import { environment } from 'src/environments/environment';

import { AppConfig } from './common';

import { PRODUCT_PROFILE, PRODUCT_PROFILES } from './product-profiles-config';


const profile = PRODUCT_PROFILES[environment.productProfile] ?? PRODUCT_PROFILES['Full'];


export const APP_CONFIG: AppConfig<PRODUCT_PROFILE> = {
  data: {
    name: profile.name ?? 'Sistema Comercial',
    nameShort: profile.nameShort ?? 'Sistema Comercial',
    description: profile.description ?? '',
    hint: profile.hint ?? '',
    organization: profile.organization ?? 'Grupo Sujetsa',
    organizationShort: profile.organizationShort ?? 'Grupo Sujetsa',
  },
  security: {
    fakeLogin: false,
    enablePermissions: true,
    encriptLocalStorageData: true,
    protectUserWork: true,
  },
  layout: {
    displayLoginRight: profile.displayLoginRight ?? false,
    displayLogo: false,
    displayNavbarHeader: true,
    displayNavbarHint: false,
    displayMenuUser: true,
    displayChangeLanguage: false,
    displayChangePassword: false,
    displaySubMenu: true,
    displayHeader: false,
    displayFooter: false,
  },
  versioning: {
    enableCheck: true,
    checkIntervalInMinutes: 10,
  },
  productProfile: profile ?? PRODUCT_PROFILES['Full'],
};
