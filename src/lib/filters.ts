import { Artist, Event, Genre, Post, Role } from "@/types/domain";

export function filterPostsByGenre(posts: Post[], genre: Genre): Post[] {
  if (genre === "All") return posts;
  return posts.filter((post) => post.genre === genre);
}

export function filterArtists(artists: Artist[], query: string, genre: Genre, role: Role): Artist[] {
  const normalizedQuery = query.trim().toLowerCase();
  return artists.filter((artist) => {
    const matchesQuery = !normalizedQuery || [artist.name, artist.handle, artist.city, artist.bio, ...artist.tags]
      .join(" ")
      .toLowerCase()
      .includes(normalizedQuery);
    const matchesGenre = genre === "All" || artist.genre === genre;
    const matchesRole = role === "All" || artist.role === role;
    return matchesQuery && matchesGenre && matchesRole;
  });
}

export function filterEvents(events: Event[], type: "All" | Event["type"], city: "All" | string): Event[] {
  return events.filter((event) => (type === "All" || event.type === type) && (city === "All" || event.city === city));
}

export function registrationLabel(joined: boolean, isFull: boolean): string {
  if (joined) return "Registered";
  if (isFull) return "Waitlist only";
  return "Join event";
}
