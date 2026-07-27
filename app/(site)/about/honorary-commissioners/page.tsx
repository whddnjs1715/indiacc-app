import { HonoraryCommissionersPage } from '@/components/pages/about/honorcommission'
import { getHonoraryCommissioners } from '@/lib/sanity'

export default async function HonoraryCommissioners() {
  const members = await getHonoraryCommissioners()

  return <HonoraryCommissionersPage members={members}/>
}