/**
 * @license
 * Copyright (c) La Vía Óntica SC, Ontica LLC and contributors. All rights reserved.
 *
 * See LICENSE.txt in the project root for complete license information.
 */


export enum PERMISSIONS {

  //
  // DEFAULT
  //

  NOT_REQUIRED = 'permission-not-required',

  BLOCKED = 'permission-blocked',

  //
  // ALMACENES
  //
  MODULE_ALMACENES = 'module-almacenes',

  ROUTE_ALMACENES_INVENTARIOS = 'route-almacenes-inventario',
  ROUTE_ALMACENES_SURTIDOS = 'route-almacenes-surtidos',
  ROUTE_ALMACENES_EMBARQUES = 'route-almacenes-embarques',
  ROUTE_ALMACENES_REPORTES = 'route-almacenes-reportes',

  FEATURE_EDICION_ORDENES_DE_INVENTARIO = 'feature-edicion-ordenes-de-inventario',

  //
  // COMPRAS
  //
  MODULE_COMPRAS = 'module-compras',

  ROUTE_COMPRAS_ORDENES_DE_COMPRA = 'route-compras-ordenes-de-compra',

  FEATURE_EDICION_ORDENES_DE_COMPRA = 'feature-edicion-ordenes-de-compra',


  //
  // COMPRAS
  //
  MODULE_VENTAS = 'module-ventas',

  ROUTE_VENTAS_PEDIDOS = 'route-ventas-pedidos',
  ROUTE_VENTAS_AUTORIZACIONES = 'route-ventas-autorizaciones',
  ROUTE_VENTAS_ENVIOS = 'route-ventas-envios',
  ROUTE_VENTAS_FACTURACION = 'route-ventas-facturacion',

  FEATURE_EDICION_PEDIDOS = 'feature-edicion-pedidos',

  //
  // ADMINISTRACION
  //
  MODULE_ADMINISTRACION_DE_SISTEMA = 'module-administracion-de-sistema',

  // CUENTAS Y CAJAS
  ROUTE_CUENTAS_Y_CAJAS = 'route-cuentas-y-cajas',

  // PANEL DE CONTROL
  ROUTE_PANEL_CONTROL = 'route-panel-control',
  FEATURE_CAMBIAR_PASSWORD = 'feature-modificar-password',

  // CONTROL DE ACCESOS
  ROUTE_CONTROL_DE_ACCESOS = 'route-control-de-accesos',
  FEATURE_EDICION_CONTROL_DE_ACCESOS = 'feature-edicion-control-de-accesos',

  // TOOLS
  TOOL_BUSCADOR_DE_PRODUCTOS = 'tool-buscador-de-productos',
}


export const PERMISSION_NOT_REQUIRED = PERMISSIONS.NOT_REQUIRED;


export function getAllPermissions() {
  return Object.keys(PERMISSIONS)
               .map(key => PERMISSIONS[key])
               .filter(permission => permission !== PERMISSIONS.BLOCKED);
}
