/**
 * @license
 * Copyright (c) La Vía Óntica SC, Ontica LLC and contributors. All rights reserved.
 *
 * See LICENSE.txt in the project root for complete license information.
 */

import { AppRoute } from './common';

import { PERMISSIONS } from "./permissions-config";


export const ROUTES: Record<string, AppRoute> = {

  // #region app-routing module

  ventas: {
    permission: PERMISSIONS.MODULE_VENTAS,
    parent: '',
    path: 'ventas',
    fullpath: '/ventas',
  },

  compras: {
    permission: PERMISSIONS.MODULE_COMPRAS,
    parent: '',
    path: 'compras',
    fullpath: '/compras',
  },

  almacenes: {
    permission: PERMISSIONS.MODULE_ALMACENES,
    parent: '',
    path: 'almacenes',
    fullpath: '/almacenes',
  },

  contabilidad: {
    permission: PERMISSIONS.BLOCKED,
    parent: '',
    path: 'contabilidad',
    fullpath: '/contabilidad',
  },

  administracion: {
    permission: PERMISSIONS.MODULE_ADMINISTRACION_DE_SISTEMA,
    parent: '',
    path: 'administracion',
    fullpath: '/administracion',
  },

  security: {
    parent: '',
    path: 'seguridad',
    fullpath: '/seguridad',
  },

  unauthorized: {
    parent: '',
    path: 'no-autorizado',
    fullpath: '/no-autorizado',
  },

  // #endregion

  // #region ventas-routing module

  ventas_pedidos: {
    permission: PERMISSIONS.ROUTE_VENTAS_PEDIDOS,
    parent: 'ventas',
    path: 'pedidos',
    fullpath: '/ventas/pedidos',
  },

  ventas_autorizaciones: {
    permission: PERMISSIONS.ROUTE_VENTAS_AUTORIZACIONES,
    parent: 'ventas',
    path: 'autorizaciones',
    fullpath: '/ventas/autorizaciones',
  },

  ventas_envios: {
    permission: PERMISSIONS.ROUTE_VENTAS_ENVIOS,
    parent: 'ventas',
    path: 'envios',
    fullpath: '/ventas/envios',
  },

  ventas_cuentas_x_cobrar: {
    permission: PERMISSIONS.BLOCKED,
    parent: 'ventas',
    path: 'cuentas-x-cobrar',
    fullpath: '/ventas/cuentas-x-cobrar',
  },

  ventas_facturacion: {
    permission: PERMISSIONS.ROUTE_VENTAS_FACTURACION,
    parent: 'ventas',
    path: 'facturacion',
    fullpath: '/ventas/facturacion',
  },

  //#endregion

  // #region compras-routing module

  compras_ordenes_de_compra: {
    permission: PERMISSIONS.ROUTE_COMPRAS_ORDENES_DE_COMPRA,
    parent: 'compras',
    path: 'ordenes-de-compra',
    fullpath: '/compras/ordenes-de-compra',
  },

  compras_cuentas_x_pagar: {
    permission: PERMISSIONS.BLOCKED,
    parent: 'compras',
    path: 'cuentas-x-pagar',
    fullpath: '/compras/cuentas-x-pagar',
  },

  //#endregion

  // #region almacenes-routing module

  almacenes_surtidos: {
    permission: PERMISSIONS.ROUTE_ALMACENES_SURTIDOS,
    parent: 'almacenes',
    path: 'surtidos',
    fullpath: '/almacenes/surtidos',
  },

  almacenes_embarques: {
    permission: PERMISSIONS.ROUTE_ALMACENES_EMBARQUES,
    parent: 'almacenes',
    path: 'embarques',
    fullpath: '/almacenes/embarques',
  },

  almacenes_inventario: {
    permission: PERMISSIONS.ROUTE_ALMACENES_INVENTARIOS,
    parent: 'almacenes',
    path: 'inventario',
    fullpath: '/almacenes/inventario',
  },

  almacenes_almacenamiento: {
    permission: PERMISSIONS.BLOCKED,
    parent: 'almacenes',
    path: 'almacenamiento',
    fullpath: '/almacenes/almacenamiento',
  },

  almacenes_reportes: {
    permission: PERMISSIONS.ROUTE_ALMACENES_REPORTES,
    parent: 'almacenes',
    path: 'reportes',
    fullpath: '/almacenes/reportes',
  },

  //#endregion

  // #region contabilidad-routing module

  contabilidad_polizas: {
    permission: PERMISSIONS.BLOCKED,
    parent: 'contabilidad',
    path: 'polizas',
    fullpath: '/contabilidad/polizas',
  },

  contabilidad_reportes: {
    permission: PERMISSIONS.BLOCKED,
    parent: 'contabilidad',
    path: 'reportes',
    fullpath: '/contabilidad/reportes',
  },

  contabilidad_catalogo_de_cuentas: {
    permission: PERMISSIONS.BLOCKED,
    parent: 'contabilidad',
    path: 'catalogo-de-cuentas',
    fullpath: '/contabilidad/catalogo-de-cuentas',
  },

  contabilidad_auxiliares: {
    permission: PERMISSIONS.BLOCKED,
    parent: 'contabilidad',
    path: 'auxiliares',
    fullpath: '/contabilidad/auxiliares',
  },

  //#endregion

  // #region system-management-routing module

  administracion_panel_de_control: {
    permission: PERMISSIONS.ROUTE_PANEL_CONTROL,
    parent: 'administracion',
    path: 'panel-de-control',
    fullpath: '/administracion/panel-de-control',
  },

  administracion_cuentas_y_cajas: {
    permission: PERMISSIONS.ROUTE_CUENTAS_Y_CAJAS,
    parent: 'administracion',
    path: 'cuentas-y-cajas',
    fullpath: '/administracion/cuentas-y-cajas',
  },

  administracion_credito_a_clientes: {
    permission: PERMISSIONS.BLOCKED,
    parent: 'administracion',
    path: 'credito-a-clientes',
    fullpath: '/administracion/credito-a-clientes',
  },

  administracion_pago_a_proveedores: {
    permission: PERMISSIONS.BLOCKED,
    parent: 'administracion',
    path: 'pago-a-proveedores',
    fullpath: '/administracion/pago-a-proveedores',
  },

  administracion_conciliacion_bancaria: {
    permission: PERMISSIONS.BLOCKED,
    parent: 'administracion',
    path: 'conciliacion-bancaria',
    fullpath: '/administracion/conciliacion-bancaria',
  },

  administracion_control_de_accesos: {
    permission: PERMISSIONS.ROUTE_CONTROL_DE_ACCESOS,
    parent: 'administracion',
    path: 'control-de-accesos',
    fullpath: '/administracion/control-de-accesos',
  },

  // #endregion

  // #region security-routing module

  security_login: {
    parent: 'seguridad',
    path: 'login',
    fullpath: '/seguridad/login'
  },

  // #endregion

};


export const BASE_DEFAULT_ROUTE = ROUTES.administracion_panel_de_control;


export const LOGIN_PATH = ROUTES.security_login.fullpath;


export const UNAUTHORIZED_PATH = ROUTES.unauthorized.path;


export const BASE_ROUTES_LIST = Object.keys(ROUTES)
                                      .map(key => ROUTES[key])
                                      .filter(x => x.parent && x.permission);
