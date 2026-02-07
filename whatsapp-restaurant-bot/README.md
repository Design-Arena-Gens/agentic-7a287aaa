## WhatsApp Ordering Assistant

Next.js + Tailwind project that powers a menu-aware WhatsApp chatbot for restaurants. Guests chat with your Twilio WhatsApp number, select dishes using short codes, and confirm orders before they hit the kitchen.

### Local Development

```bash
npm install
npm run dev
```

The app runs at [http://localhost:3000](http://localhost:3000). Use the landing page material to understand the conversation flow and configuration steps.

### Environment Configuration

Create `.env.local` with:

```
TWILIO_ACCOUNT_SID=ACXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
TWILIO_AUTH_TOKEN=your_auth_token
TWILIO_WHATSAPP_NUMBER=whatsapp:+14155238886
KV_REST_API_URL=https://<your-upstash-instance>.upstash.io
KV_REST_API_TOKEN=<token>
```

- `TWILIO_AUTH_TOKEN` enables webhook signature validation. When omitted, the app skips validation so you can test with curl.
- `KV_REST_API_*` connects to Vercel KV / Upstash Redis for conversation persistence. Without these variables, sessions fall back to an in-memory map (suitable for development only).

### Connecting Twilio WhatsApp

1. Deploy the app (Vercel recommended).
2. In [Twilio Console](https://console.twilio.com/), configure your WhatsApp sender's webhook to `https://<your-domain>/api/whatsapp`.
3. Send yourself a WhatsApp message to start the flow. The bot will:
   - Capture a name for the order
   - Offer menu codes generated from `src/lib/menu.ts`
   - Ask for per-item notes or allergies
   - Present a confirmation summary

### Where to Customize

- `src/lib/menu.ts` — edit dishes, prices, and descriptions.
- `src/lib/order-flow.ts` — conversation state machine; extend the `awaitingConfirmation` branch to notify staff or integrate with your POS.
- `src/app/api/whatsapp/route.ts` — Twilio webhook handler. Add downstream integrations here (email, Slack, etc).
- `src/app/page.tsx` — marketing/ops landing page.

### Production Build

```bash
npm run build
npm start
```

### Linting

```bash
npm run lint
```

### Testing Webhooks Locally

Expose your dev server with [ngrok](https://ngrok.com/):

```bash
ngrok http 3000
```

Update the Twilio webhook URL to the secure ngrok address, then send a WhatsApp message to drive the conversation.

