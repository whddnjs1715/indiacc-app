import { MainPage } from "@/components/pages/main"
import { getAllEvents } from "@/lib/sanity"

export default async function Home() {
  const events = await getAllEvents()

  return (
    <>
      <MainPage events={events}/>
    </>
  )
}