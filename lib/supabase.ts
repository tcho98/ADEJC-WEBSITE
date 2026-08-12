import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// Client-side / general use (respects Row Level Security)
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Server-side only client with elevated rights, used in protected API routes.
// NEVER import this in a client component.
export function getSupabaseAdmin() {
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
  return createClient(supabaseUrl, serviceKey);
}

export type EventRow = {
  id: string;
  title: string;
  description: string;
  location: string;
  event_date: string; // ISO date
  image_url: string | null;
  created_at: string;
};

export type GalleryPhotoRow = {
  id: string;
  image_url: string;
  caption: string;
  created_at: string;
};

export type MentorRow = {
  id: string;
  name: string;
  role: string;
  bio: string;
  photo_url: string | null;
  display_order: number;
  created_at: string;
};

export type ArticleRow = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image_url: string | null;
  published_at: string;
  created_at: string;
};

export type MemberRow = {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  created_at: string;
};