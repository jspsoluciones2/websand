-- ============================================================================
-- Compartiendo Arte — esquema de la tabla de certificados
--
-- Ejecutar una sola vez en el SQL Editor del proyecto de Supabase.
-- Es idempotente: se puede volver a correr sin romper nada.
--
-- El Worker consulta esta tabla con la service_role key, siempre del lado
-- servidor: `GET /api/certificado?doc=...` -> select nombre,url limit 1.
-- ============================================================================

create table if not exists public.certificados (
  id         bigint generated always as identity primary key,
  documento  bigint      not null check (documento > 0),
  nombre     text        not null check (length(trim(nombre)) > 0),
  url        text,
  creado_en  timestamptz not null default now()
);

-- Un certificado por documento. El Worker busca por igualdad exacta y toma la
-- primera fila, así que este índice único es también el que resuelve la
-- consulta: si se cargan dos filas con el mismo documento, una pisa a la otra
-- de forma silenciosa y el resultado queda indeterminado.
create unique index if not exists certificados_documento_key
  on public.certificados (documento);

-- RLS encendido y SIN políticas a propósito: anon y authenticated no pueden
-- leer ni escribir nada. La service_role key ignora RLS por diseño, y es la
-- única que usa el Worker. Si algún día el navegador tiene que leer la tabla
-- directamente, ahí sí hay que agregar una política — y solo entonces.
alter table public.certificados enable row level security;

comment on table  public.certificados           is 'Certificados emitidos. Consulta pública vía Worker; nunca directo desde el navegador.';
comment on column public.certificados.documento is 'Número de documento del participante. Se compara con igualdad exacta.';
comment on column public.certificados.url       is 'URL de la imagen del certificado (Cloudinary). Puede ser NULL.';

-- ============================================================================
-- Carga de datos
--
-- `on conflict (documento) do update` permite recargar el mismo archivo sin
-- duplicar filas: el documento es la clave de negocio.
-- ============================================================================

-- insert into public.certificados (documento, nombre, url) values
--   (1000000001, 'Nombre Apellido', 'https://res.cloudinary.com/dvo5crvec/image/upload/certificado-1.png'),
--   (1000000002, 'Otro Nombre',    'https://res.cloudinary.com/dvo5crvec/image/upload/certificado-2.png')
-- on conflict (documento) do update
--   set nombre = excluded.nombre,
--       url    = excluded.url;

-- ============================================================================
-- Verificación posterior
-- ============================================================================

-- select count(*) as total from public.certificados;
-- select * from public.certificados order by creado_en desc limit 5;
-- explain analyze
--   select nombre, url from public.certificados where documento = 1000000001 limit 1;
--   -- Debe decir "Index Scan using certificados_documento_key".
