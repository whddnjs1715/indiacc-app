import { type SchemaTypeDefinition } from 'sanity'

import { heroType } from './heroType'
import { documentType } from './documentType'
import { eventType } from './eventType'
import { boardMemberType } from './boardMemberType'
import { memberCompanyType } from './memberCompanyType'
import { honoraryCommissionerType } from './honoraryCommissionerType'
import { newsType } from './newsType'
import { spainIndiaDotImgType } from './spainIndiaDotImgType'
import { aboutSectionType } from './aboutSectionType'
import { aboutPageType } from './aboutPageType'
import { indoSpanishTiesType } from './indoSpanishTiesType'
 
export const schemaTypes: SchemaTypeDefinition[] = [
  boardMemberType,
  documentType,
  eventType,
  heroType,
  honoraryCommissionerType,
  memberCompanyType,
  newsType,
  spainIndiaDotImgType,
  aboutSectionType,
  aboutPageType,
  indoSpanishTiesType,
]