import { MembersListPage } from "@/components/pages/members/membersListPage"
import { getMemberCompanies } from '@/lib/sanity'

export default async function MembersList() {
  const companies = await getMemberCompanies()
  return <MembersListPage companies={companies}/>
}