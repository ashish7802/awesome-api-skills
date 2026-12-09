import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_ANON_KEY!
);

export async function fetchActiveProjects(ownerId: string) {
  const { data, error } = await supabase
    .from("projects")
    .select("id, name, created_at")
    .eq("owner_id", ownerId)
    .order("created_at", { ascending: false })
    .limit(20);

  if (error) throw new Error(`Supabase query failed: ${error.message}`);
  return data;
}
