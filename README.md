# Ceci Maquiagem · Página de captura

Página de captura da **Ceci Maquiagem (Ceci Atacado): maquiagens para revenda**,
no Moda Center, em Santa Cruz do Capibaribe-PE. Foco: levar o visitante ao WhatsApp.

- `/`: página de captura (React + TypeScript + Tailwind + Lucide). O WhatsApp abre com a mensagem "Olá, vim do Google!…".
- `/links`: página de link na bio do Instagram. O WhatsApp abre com a mensagem "Vim pelo Instagram…".

## Rodar localmente
```bash
npm install
npm run dev
```

## Publicar na Vercel
Na Vercel: Add New → Project → importe este repositório → Deploy. A Vercel reconhece o Vite sozinha.

## Onde mudar as coisas
| O quê | Arquivo |
|---|---|
| WhatsApp e mensagem | `src/lib/whatsapp.ts` |
| Endereço, Instagram, Maps | `src/config/site.ts` |
| Meta Pixel (desligado) | `src/config/tracking.ts` |
| Eventos e UTMs | `src/lib/analytics.ts` |
| Cores e fontes | `tailwind.config.js` |
| Fotos (WebP) | `public/images/` |
| Créditos Click Digital | `src/components/ClickDigitalCredits.tsx` (falta o código oficial) |

### Ativar o Meta Pixel
1. Em `src/config/tracking.ts`, coloque o ID em `metaPixelId` e mude `metaPixelEnabled` para `true`.
2. O Pixel só dispara para quem consentiu, ou seja, quem tem `localStorage['ceci_tracking_consent'] === 'granted'`.
   Esse valor precisa ser gravado por um aviso de cookies ou consentimento, que ainda não existe na página.

Eventos: `PageView`, `Contact` (cliques no WhatsApp, com `channel` e `button_location`), `InstagramClick` e `MapClick`.
Os parâmetros UTM da URL são guardados durante a sessão e enviados junto com os eventos.
