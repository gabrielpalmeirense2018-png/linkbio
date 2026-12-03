/**
 * Meta Pixel — DESATIVADO por padrão.
 * Para ativar: informe um ID válido, mude metaPixelEnabled para true
 * e registre o consentimento do visitante (ver CONSENT_STORAGE_KEY).
 */
export const TRACKING_CONFIG = {
  metaPixelEnabled: false,
  metaPixelId: '',
};

/** Valor 'granted' nesta chave do localStorage indica consentimento do visitante. */
export const CONSENT_STORAGE_KEY = 'ceci_tracking_consent';
