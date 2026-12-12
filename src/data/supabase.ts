import { createClient } from "@supabase/supabase-js";
export const supabase = import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY ? createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_ANON_KEY) : null;
export const remoteMode = Boolean(supabase);
export async function syncRecord(table: string, record: Record<string, unknown>) {
  if (!supabase) return;
  const { data } = await supabase.auth.getSession();
  if (!data.session) throw new Error("Vui lòng đăng nhập để đồng bộ dữ liệu.");
  const { error } = await supabase.from(table).upsert({ ...record, user_id: data.session.user.id });
  if (error) throw error;
}
