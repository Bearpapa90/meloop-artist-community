import { notFound } from "next/navigation";
import { getArtistById } from "@/data/artists";
import { ArtistDetailClient } from "./ArtistDetailClient";

export default async function ArtistDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const artist = getArtistById(id);
  if (!artist) notFound();
  return <ArtistDetailClient artist={artist} />;
}
