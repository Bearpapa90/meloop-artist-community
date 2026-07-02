import { notFound } from "next/navigation";
import { getEventById } from "@/data/events";
import { EventDetailClient } from "./EventDetailClient";

export default async function EventDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const event = getEventById(id);
  if (!event) notFound();
  return <EventDetailClient event={event} />;
}
