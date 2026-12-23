CREATE TABLE IF NOT EXISTS conversiones (
  minuto INTEGER NOT NULL,
  accion TEXT NOT NULL,
  servicio TEXT NOT NULL,
  pagina TEXT NOT NULL,
  ubicacion TEXT NOT NULL,
  total INTEGER NOT NULL DEFAULT 1,
  PRIMARY KEY (minuto, accion, servicio, pagina, ubicacion)
) WITHOUT ROWID;
