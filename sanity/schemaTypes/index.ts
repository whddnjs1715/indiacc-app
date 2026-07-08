import { type SchemaTypeDefinition } from 'sanity'

import { heroType } from './heroType'
import { documentType } from './documentType'
import { eventType } from './eventType'
import { boardMemberType } from './boardMemberType'
import { memberCompanyType } from './memberCompanyType'
 
export const schemaTypes: SchemaTypeDefinition[] = [
  heroType,
  documentType,
  eventType,
  boardMemberType,
  memberCompanyType,
]