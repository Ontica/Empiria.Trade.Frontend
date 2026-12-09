/**
 * @license
 * Copyright (c) La Vía Óntica SC, Ontica LLC and contributors. All rights reserved.
 *
 * See LICENSE.txt in the project root for complete license information.
 */

import { AppProductProfile } from './common';


export type PRODUCT_PROFILE = 'Full';


export const PRODUCT_PROFILES: Record<PRODUCT_PROFILE, AppProductProfile<PRODUCT_PROFILE>> = {
  Full: {
    key: 'Full',
    name: 'Sistema Comercial',
    nameShort: 'Sistema Comercial',
    description: '',
  },
};
