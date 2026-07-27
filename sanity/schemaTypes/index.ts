import { type SchemaTypeDefinition } from 'sanity'

import { heroType } from './heroType'
import { documentType } from './documentType'
import { eventType } from './eventType'
import { boardMemberType } from './boardMemberType'
import { memberCompanyType } from './memberCompanyType'
import { honoraryCommissionerType } from './honoraryCommissionerType'
import { newsType } from './newsType'
 
export const schemaTypes: SchemaTypeDefinition[] = [
  heroType,
  documentType,
  eventType,
  boardMemberType,
  memberCompanyType,
  honoraryCommissionerType,
  newsType,
]