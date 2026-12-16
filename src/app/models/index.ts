/**
 * @license
 * Copyright (c) La Vía Óntica SC, Ontica LLC and contributors. All rights reserved.
 *
 * See LICENSE.txt in the project root for complete license information.
 */


// By default, use entities as models and only map them when necessary.
//
// Use cases MUST receive model objects as parameters, internally map them to
// entities, and then operate and CONVERT BACK those entities to model objects
// in order to return any information.
// It is important do not LEAK domain entities outside use case boundaries.
//
// However, domain providers MUST receive and return entity objects and are
// responsible of internally convert them to any appropiate data structure
// needed for external services interaction.
//

export * from './base/access-control';

export * from './base/data-table';

export * from './base/dynamic-form-fields';

export * from './base/explorer-data';

export * from './base/files';

export * from './base/operations-log';

export * from './bills';

export * from './contacts';

export * from './customer';

export * from './documents';

export * from './edition-command';

export * from './history';

export * from './imported-data';

export * from './inventory-orders';

export * from './inventory-reports';

export * from './money-account-transaction-items';

export * from './money-account-transactions';

export * from './money-accounts';

export * from './orders';

export * from './packing';

export * from './product';

export * from './purchase-orders';

export * from './reporting';

export * from './sales-orders';

export * from './shipping';
