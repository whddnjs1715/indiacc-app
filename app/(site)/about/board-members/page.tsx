import { BoardMembersPage } from '@/components/pages/about/boardmembers'
import { getBoardMembers } from '@/lib/sanity'

export const revalidate = 60

export default async function BoardMembers() {
  const members = await getBoardMembers()

  return <BoardMembersPage members={members}/>
}