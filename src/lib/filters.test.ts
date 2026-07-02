import { describe, expect, it } from "vitest";
import { artists } from "@/data/artists";
import { events } from "@/data/events";
import { posts } from "@/data/posts";
import { filterArtists, filterEvents, filterPostsByGenre, registrationLabel } from "./filters";

describe("product filters", () => {
  it("filters feed posts by genre", () => {
    expect(filterPostsByGenre(posts, "R&B")).toHaveLength(1);
    expect(filterPostsByGenre(posts, "All")).toHaveLength(posts.length);
  });

  it("filters artists with search, role and genre", () => {
    const result = filterArtists(artists, "tokyo", "R&B", "Singer");
    expect(result.map((artist) => artist.id)).toEqual(["mina-park"]);
  });

  it("filters events by type and city", () => {
    expect(filterEvents(events, "Online", "Online")).toHaveLength(3);
  });

  it("returns the correct registration label", () => {
    expect(registrationLabel(true, false)).toBe("Registered");
    expect(registrationLabel(false, true)).toBe("Waitlist only");
  });
});
