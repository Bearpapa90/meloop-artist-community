export const genres = ["All", "Pop", "R&B", "Hip-hop", "Electronic", "Acoustic", "Voice"] as const;
export type Genre = (typeof genres)[number];

export const roles = ["All", "Singer", "Rapper", "Producer", "Songwriter", "Voice Actor"] as const;
export type Role = (typeof roles)[number];

export type Track = {
  id: string;
  title: string;
  artistName: string;
  duration: string;
  accent: string;
};

export type Artist = {
  id: string;
  name: string;
  handle: string;
  role: Exclude<Role, "All">;
  genre: Exclude<Genre, "All">;
  city: string;
  bio: string;
  avatar: string;
  accent: string;
  followers: number;
  track: Track;
  tags: string[];
};

export type Post = {
  id: string;
  artistId: string;
  artistName: string;
  handle: string;
  avatar: string;
  accent: string;
  genre: Exclude<Genre, "All">;
  body: string;
  createdAt: string;
  likes: number;
  comments: number;
  track?: Track;
  featured?: boolean;
};

export type EventType = "Online" | "In person";

export type Event = {
  id: string;
  title: string;
  type: EventType;
  city: string;
  date: string;
  time: string;
  attendees: number;
  capacity: number;
  category: "Live" | "Workshop" | "Networking" | "Showcase";
  description: string;
  accent: string;
  tags: string[];
  host: string;
};
