import { MainPage } from "@/components/pages/main"
import { getAllEvents, getMainPageLogos, getSpainIndiaDotImg } from "@/lib/sanity"

export default async function Home() {
  const events = await getAllEvents()
  const memberLogos = await getMainPageLogos()

  return (
    <>
      <MainPage events={events} memberLogos={memberLogos}/>
    </>
  )
}