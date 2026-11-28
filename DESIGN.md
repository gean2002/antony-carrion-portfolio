# Design System — MONOLITH & KINETIC CRAFT

## 1. Direzione Creativa

- **Identità visiva:** Studio digitale contemporaneo ad alta precisione editoriale (riferimenti: Awwwards, Teenage Engineering, Apple Keynote).
- **Anti-pattern vietati (Zero AI Slop):** Vietati sfondi con bagliori viola/ciano generici, griglie di card tutte uguali con bordi neon, cerchi sfumati attorno alle icone, badge superflui sopra ogni titolo, animazioni di ingresso identiche su ogni blocco e testo generico da template.
- **Principio guida:** Polarità cromatica editoriale alternata allo scroll (Dark Ossidiana `#0A0A0C` ↔ Light Carta Architettonica `#F4F3EE`) con griglia svizzera a hairline nitide e un unico accento chirurgico (`#FF4500`, max 5% della UI).

## 2. Palette & Token Semantici

### Superfici & Polarità
- `--bg-obsidian`: `#0A0A0C` (Canvas primario Dark: Header, Hero, Scrollytelling `<VibeMonolithScrubber />`, Portfolio Gallery Stage, Footer).
- `--bg-obsidian-elevated`: `#121216` (Superficie elevata Dark per card/input su dark).
- `--bg-paper`: `#F4F3EE` (Canvas secondario Light: Chi Sono, Servizi interattivi, Fasi 01–05, Stack Tecnologico, CTA Vulcanica, FAQ, Contatti & Form).
- `--bg-paper-elevated`: `#FFFFFF` / `#EAE8E1` (Superficie elevata Light per pannelli, form card, pill inattive).

### Testi & Gerarchia (Contrasto verificato WCAG AA+)
- **Su Dark (`#0A0A0C`):**
  - `--text-on-dark-primary`: `#F4F3EE` (contrasto ~17.8:1)
  - `--text-on-dark-secondary`: `#A1A1AA` (contrasto ~7.5:1)
  - `--text-on-dark-muted`: `#8E8E93` (contrasto ~5.8:1 — mai scendere sotto `#8E8E93` su `#0A0A0C`)
- **Su Light (`#F4F3EE`):**
  - `--text-on-light-primary`: `#0A0A0C` (contrasto ~17.8:1)
  - `--text-on-light-secondary`: `#3F3F46` (contrasto ~9.6:1)
  - `--text-on-light-muted`: `#52525B` (contrasto ~7.0:1)

### Accento Chirurgico & Stato
- `--accent-signal`: `#FF4500` (Arancio Segnale: pallino disponibilità, indici attivi, hover CTA, hairline di progresso, linea SVG tracciata).
- `--accent-signal-hover`: `#E03D00`
- `--accent-signal-text-on-light`: `#C83400` (variante ad alto contrasto >= 4.5:1 quando usata come testo piccolo su `#F4F3EE`).
- `--accent-signal-text-on-dark`: `#FF632B` (variante >= 4.5:1 per testo piccolo su `#0A0A0C`).
- `--status-live`: `#10B981` (verde discreto per stato disponibilità e collegamento WhatsApp).

### Griglia & Hairline Svizzere
- `--hairline-dark`: `rgba(255, 255, 255, 0.10)`
- `--hairline-dark-strong`: `rgba(255, 255, 255, 0.22)`
- `--hairline-light`: `rgba(10, 10, 12, 0.12)`
- `--hairline-light-strong`: `rgba(10, 10, 12, 0.24)`

## 3. Tipografia (Self-Hosted)

Tutte le famiglie sono servite localmente tramite `@fontsource` (zero richieste a server terzi, piena conformità GDPR/CSP):

- **Display:** `'Space Grotesk'`, sans-serif — pesi `500`, `700`; tracking `-0.03em` sui titoli monumentali (`line-height: 0.94`).
- **Editorial Serif Accent:** `'Instrument Serif'`, serif (stile `italic`) — usata selettivamente su 1–2 parole chiave nei titoli hero/sezione (es. *Vibe Coder*, *Su Misura*) per contrasto editoriale.
- **Body:** `'Plus Jakarta Sans'`, sans-serif — pesi `400`, `500`, `600`, `700`; `line-height: 1.6`, `text-wrap: pretty`.
- **Metadati / Metriche / Indici:** `'JetBrains Mono'`, monospace — pesi `400`, `500`, `700`; `font-variant-numeric: tabular-nums` obbligatorio per `< 0.8s`, `01/05`, `PageSpeed 98`, contatori.

## 4. Coreografia a 6 Atti (60fps Scroll)

1. **Atto 1 — Header Minimal + Hero Monumentale (`#0A0A0C`, `100svh`):**
   - Header fisso con backdrop translucido allo scroll: parola/monogramma Antony Carrion a sinistra, 5 link essenziali al centro, switch `IT / ES` + bottone `Preventivo` a destra.
   - Hero: pill live (`DISPONIBILE PER NUOVI PROGETTI · TORINO / REMOTO`), titolo monumentale con mask-reveal verticale `ANTONY CARRION` e sottotitolo `Web Designer & ` + *Vibe Coder* in `Instrument Serif` italic, doppio CTA (`Richiedi Preventivo Gratuito` + `Esplora i 7 Progetti`), striscia tecnica inferiore in `JetBrains Mono` (`< 0.8s Load` · `Risposta < 24h` · `100% Su Misura`).
2. **Atto 2 — Scrollytelling `<VibeMonolithScrubber />` (`#0A0A0C`, `240vh`):**
   - Stage sticky `100svh` con `<canvas>` full-bleed legato allo scroll con smorzamento `lerp(0.12)`.
   - Precaricamento progressivo `/frames/monolith/frame-0001.webp`..`frame-0060.webp` (e `/frames/monolith-mobile/` su viewport < 768px) via `createImageBitmap` + `requestIdleCallback`.
   - Fallback procedurale immediato su `<canvas>` (lastre di vetro ossidiana e linee di luce `#FF4500` / `#F4F3EE` in proiezione prospettica 3D reattiva allo scroll) finché i WebP non sono presenti.
   - 3 beat tipografici sincronizzati a `0.15`, `0.50`, `0.82`.
3. **Atto 3 — Inversione Polarità Light (`#F4F3EE`): Chi Sono + Servizi:**
   - Sezione "Chi Sono" asimmetrica: storia reale (Torino, Ettore Majorana Grugliasco, ingegneria moderna + vibe coding) + media/ritratto in cornice nitida con leggero parallasse verticale (`transform: translate3d`).
   - "Servizi": 4 righe editoriali a tutta larghezza separate da hairline (`01`..`04`) espandibili fluidamente via CSS `grid-template-rows` con deliverable, stack e CTA di pre-selezione servizio.
4. **Atto 4 — Portfolio Gallery Stage (`#0A0A0C`):**
   - I 3 progetti principali (Corte Pietranova, Q Sushi Bar, JM Barber Club) come **Sticky Stacking Showcase Cards** con scala progressiva `1 -> 0.95` e profondità morbida allo scroll.
   - Sotto: blocco **"Archivio Completo · 7 Siti in Produzione"** con drawer/toggle fluido e filtri per categoria che svela tutti i 7 progetti live su Vercel senza ricaricamento pagina.
5. **Atto 5 — Fasi di Lavoro (01–05) + Tecnologie + CTA Vulcanica (`#F4F3EE`):**
   - Timeline verticale delle 5 fasi (`Discussione` -> `Lancio`) con tracciato SVG animato in tempo reale allo scroll (`stroke-dashoffset`) e numeri `tabular-nums`.
   - Striscia Tecnologie minimalista monochrome + banner fotografico con `/cta-traveler.jpg` ("Il progetto pronto inizia qui" + CTA al form).
6. **Atto 6 — FAQ Editoriali + Form Preventivo + Footer (`#F4F3EE` -> `#0A0A0C`):**
   - Accordion FAQ CSS `grid-template-rows` per le 5 domande reali.
   - Sezione Contatti a 2 colonne: sinistra con contatti diretti e garanzie, destra con modulo multi-step fluido (o modulo strutturato con pill tattili + step opzionale materiali) completo di validazione, honeypot, privacy e fallback WhatsApp precompilato.
   - Footer ossidiana `#0A0A0C` con link legali, preferenze cookie e banner cookie privacy-first; pulsante WhatsApp flottante nascosto automaticamente quando il form contatti è visibile su mobile.

## 5. Geometria, Iconografia & Motion Tokens

- **Icone:** Unica famiglia `lucide` tramite `better-icons` con `strokeWidth={1.5}` coerente su tutta la UI e colori via `currentColor`.
- **Border Radius Concentrici:** Outer `16px` (`rounded-2xl`), inner `10px` (`p-1.5` = `6px`) o `12px` (`rounded-xl`) con `8px` (`rounded-lg`) interno; pill `rounded-full` solo per controlli compatti e chip.
- **Image Outlines:** `outline: 1px solid oklch(1 0 0 / 0.1)` su superfici dark; `outline: 1px solid oklch(0 0 0 / 0.1)` su superfici light.
- **Curve & Durate:**
  - `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`
  - `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`
  - `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)`
  - Press feedback: `transform: scale(0.96)` su `:active` (120ms).
  - Solo proprietà compositabili: `transform`, `opacity`, `clip-path`, `<canvas>`, `stroke-dashoffset` (e `grid-template-rows` per accordion). Mai `transition: all`.
- **Mobile Native:** `100svh` per Hero e Scrollytelling stage, `100dvh` per drawer/modali, `font-size: 16px` minimo su input/textarea/select, `touch-action: manipulation`, hit area `>= 44x44px`, `env(safe-area-inset-*)`.
