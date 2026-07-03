import { getEventBySlug } from '@/lib/sanity'
import { notFound } from 'next/navigation'
import { EventDetail } from '@/components/pages/events/EventDetail'

export default async function EventPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const event = await getEventBySlug(slug)

  if (!event) {
    notFound() // 404
  }

  return <EventDetail event={event} />
}