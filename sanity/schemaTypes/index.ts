import { type SchemaTypeDefinition } from 'sanity'

import { heroType } from './heroType'
import { documentType } from './documentType'
import { eventType } from './eventType'
 
export const schemaTypes: SchemaTypeDefinition[] = [
  heroType,
  documentType,
  eventType,
]