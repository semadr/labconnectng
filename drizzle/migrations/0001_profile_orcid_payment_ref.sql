ALTER TABLE public.profiles ADD COLUMN orcid text NOT NULL DEFAULT '';
ALTER TABLE public.orders ADD COLUMN payment_ref text;
CREATE UNIQUE INDEX orders_payment_ref_key ON public.orders(payment_ref) WHERE payment_ref IS NOT NULL;
CREATE OR REPLACE FUNCTION public.handle_new_user() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, institution, orcid)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', ''), COALESCE(NEW.raw_user_meta_data->>'institution', ''), COALESCE(NEW.raw_user_meta_data->>'orcid', ''))
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END $$;