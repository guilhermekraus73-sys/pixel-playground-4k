CREATE TABLE public.checkout_orders (
  order_id text PRIMARY KEY,
  context jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.checkout_orders TO service_role;
ALTER TABLE public.checkout_orders ENABLE ROW LEVEL SECURITY;
-- No policies: only server code with the service role reads or writes order context.