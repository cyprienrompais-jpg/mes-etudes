// Réglages de connexion au service en ligne (Supabase).
// Tant que ces deux valeurs sont vides, l'application tourne en « mode essai » :
// tout est enregistré sur l'appareil seulement, sans compte.
// Une fois le projet Supabase créé, coller ici l'URL du projet et la clé « anon public »
// (Supabase → Project Settings → API). Cette clé est faite pour être publique :
// la sécurité vient des règles de la base (voir supabase/schema.sql).
export const SUPABASE_URL = "https://sllqezpmbbeicjcvpewn.supabase.co";
export const SUPABASE_ANON_KEY = "sb_publishable_qf88zY4pEsyYl2NIJOhgVw_0lMIoIwY";

// Inscription libre : passer à true seulement après avoir activé les inscriptions dans Supabase
// (Authentication → Sign In / Providers → Allow new users to sign up).
export const INSCRIPTION_OUVERTE = false;

export const APP_NAME = "Mes Études";
