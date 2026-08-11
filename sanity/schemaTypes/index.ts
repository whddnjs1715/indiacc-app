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
import { eventsPageType } from './eventsPageType'
import { membershipPageType } from './membershipPageType'
import { becomeMemberPageType } from './becomeMemberPageType'
import { membersListPageType } from './membersListPageType'
import { newsPageType } from './newsPageType'
import { contactPageType } from './contactPageType'
 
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
  eventsPageType,
  membershipPageType,
  becomeMemberPageType,
  membersListPageType,
  newsPageType,
  contactPageType
]