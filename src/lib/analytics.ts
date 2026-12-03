import { CONSENT_STORAGE_KEY, TRACKING_CONFIG } from '../config/tracking';

type Params = Record<string, string>;
type Fbq = ((...args: unknown[]) => void) & { callMethod?: (...a: unknown[]) => void; queue?: unknown[]; loaded?: boolean; version?: string; push?: unknown };

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const;
const UTM_STORAGE_KEY = 'ceci_utm';
const STANDARD_EVENTS = new Set(['PageView', 'Contact']);

let pixelLoaded = false;
let pageViewSent = false;
const lastFired = new Map<string, number>();

function safeStorage<T>(fn: () => T, fallback: T): T {
  try {
    return fn();
  } catch {
    return fallback;
  }
}

/** Guarda os parâmetros UTM da URL durante a sessão (sem dados pessoais). */
export function captureUtms(): void {
  const params = new URLSearchParams(window.location.search);
  const found: Params = {};
  UTM_KEYS.forEach((key) => {
    const value = params.get(key);
    if (value) found[key] = value.slice(0, 100);
  });
  if (Object.keys(found).length) {
    safeStorage(() => sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(found)), undefined);
  }
}

function getUtms(): Params {
  return safeStorage(() => JSON.parse(sessionStorage.getItem(UTM_STORAGE_KEY) || '{}') as Params, {});
}

function hasConsent(): boolean {
  return safeStorage(() => localStorage.getItem(CONSENT_STORAGE_KEY) === 'granted', false);
}

function isTrackingActive(): boolean {
  return TRACKING_CONFIG.metaPixelEnabled && /^\d{10,20}$/.test(TRACKING_CONFIG.metaPixelId) && hasConsent();
}

function loadPixel(): void {
  if (pixelLoaded || window.fbq) return;
  const fbq: Fbq = function (...args: unknown[]) {
    if (fbq.callMethod) fbq.callMethod(...args);
    else fbq.queue!.push(args);
  } as Fbq;
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = '2.0';
  fbq.queue = [];
  window.fbq = fbq;
  window._fbq = fbq;
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://connect.facebook.net/en_US/fbevents.js';
  document.head.appendChild(script);
  fbq('init', TRACKING_CONFIG.metaPixelId);
  pixelLoaded = true;
}

/** Inicializa o Pixel e envia PageView — somente se ativado, com ID válido e consentimento. */
export function initTracking(): void {
  captureUtms();
  if (!isTrackingActive() || pageViewSent) return;
  loadPixel();
  window.fbq?.('track', 'PageView');
  pageViewSent = true;
}

/** Dispara um evento sem bloquear a navegação. Ignora disparos duplicados em sequência. */
export function trackEvent(name: string, params: Params = {}): void {
  if (!isTrackingActive()) return;
  const key = `${name}:${JSON.stringify(params)}`;
  const now = Date.now();
  if (now - (lastFired.get(key) ?? 0) < 1000) return;
  lastFired.set(key, now);
  try {
    loadPixel();
    const payload = { ...getUtms(), ...params };
    window.fbq?.(STANDARD_EVENTS.has(name) ? 'track' : 'trackCustom', name, payload);
  } catch {
    /* o rastreamento nunca pode impedir a abertura do link */
  }
}

export type ButtonLocation = 'header' | 'hero' | 'products' | 'final_cta' | 'footer' | 'mobile_bar';

export const trackWhatsApp = (location: ButtonLocation) =>
  trackEvent('Contact', { channel: 'whatsapp', button_location: location });
export const trackInstagram = (location: ButtonLocation) => trackEvent('InstagramClick', { button_location: location });
export const trackMap = () => trackEvent('MapClick');
