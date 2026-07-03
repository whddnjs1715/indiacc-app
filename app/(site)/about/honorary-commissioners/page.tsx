import { HonoraryCommissionersPage } from '@/components/pages/about/honorcommission'
import { getBoardMembers } from '@/lib/sanity'

export default async function HonoraryCommissioners() {
  const members = await getBoardMembers()

  return <HonoraryCommissionersPage members={members}/>
}