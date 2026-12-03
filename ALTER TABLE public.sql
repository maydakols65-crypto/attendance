ALTER TABLE public.clinic_requests
ADD COLUMN IF NOT EXISTS request_code text;

CREATE UNIQUE INDEX IF NOT EXISTS clinic_requests_request_code_unique
ON public.clinic_requests (request_code)
WHERE request_code IS NOT NULL;