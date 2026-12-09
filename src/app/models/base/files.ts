/**
 * @license
 * Copyright (c) La Vía Óntica SC, Ontica LLC and contributors. All rights reserved.
 *
 * See LICENSE.txt in the project root for complete license information.
 */

export interface FileResource {
  url: string;
  type?: FileType;
  fileName?: string;
  contentBase64?: string;
  contentType?: string;
}


export enum FileType {
  Excel = 'Excel',
  Csv   = 'Csv',
  PDF   = 'Pdf',
  Xml   = 'Xml',
  HTML  = 'HTML',
  Zip   = 'Zip',
}


export type FileTypeAllowed = 'all' | 'pdf' | 'excel' | 'csv' | 'txt' | 'image' | 'xml';
