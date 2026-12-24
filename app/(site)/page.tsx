import { MainPage } from "@/components/pages/main"
import { getAllEvents, getMainPageLogos } from "@/lib/sanity"

export const revalidate = 60

export default async function Home() {
  const events = await getAllEvents()
  const memberLogos = await getMainPageLogos()

  return (
    <>
      <MainPage events={events} memberLogos={memberLogos}/>
    </>
  )
}