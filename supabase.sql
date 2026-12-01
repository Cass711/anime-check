-- 在 Supabase SQL Editor 里执行（一次性）
-- 这个表用来存网站所有数据（留言/诗/钓鱼/兑换码等，整个 JSON 存一行）
create table if not exists kv (
  key text primary key,
  value jsonb,
  updated_at timestamptz default now()
);
