-- Base Neon « meltech-db » : aperçus enregistrés (90 jours) et compteurs anti-abus (2 jours).
CREATE TABLE IF NOT EXISTS apercus (
  id text PRIMARY KEY,
  reponses jsonb NOT NULL,
  apercu jsonb NOT NULL,
  logo text,
  cree_le timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS apercus_cree_le ON apercus (cree_le);
CREATE TABLE IF NOT EXISTS apercu_usage (
  jour date NOT NULL,
  cle text NOT NULL,
  n integer NOT NULL,
  PRIMARY KEY (jour, cle)
);
