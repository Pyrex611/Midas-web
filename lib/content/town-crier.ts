export const TOWN_CRIER_SNIPPETS = {
  envAutoDetection: `# .env.local (Environment Variables)
MIDAS_API_KEY=midas_live_a1b2c3d4e5f6...
MIDAS_BASE_URL=https://midas.pyrexxai.com

// In your Next.js App / Server Action
import { MidasClient } from '@midas-aem/client';

// Zero arguments needed — automatically reads process.env.MIDAS_API_KEY
const midas = new MidasClient();

await midas.subscribe({
  email: 'subscriber@domain.com',
  name: 'Alex Mercer',
  gongId: 'midas',
  cadence: 'weekly',
  metadata: { role: 'Founder', isAgency: true }
});`,

  universalScript: `<!-- 1. Add Universal Script Once -->
<script src="/api/public/town-crier/widget.js" async></script>

<!-- 2. Safe Publishable Key Modal Trigger (Write-Only) -->
<button
  data-town-crier-modal
  data-key="midas_pk_YOUR_GONG_KEY"
  data-gong="midas"
  data-fields="name,email,cadence"
  data-theme-mode="match-host"
  data-headline="Join 15,000+ Founders"
  data-button="Get Instant Access →">
  Subscribe to Newsletter
</button>`,

  reactComponentSnippet: `'use client';
import { MidasModal } from '@midas-aem/client/react';

export function NewsletterButton() {
  return (
    <MidasModal
      endpoint="/api/midas/subscribe"
      gongId="midas"
      themeMode="match-host"
      developerToggle
      className="btn btn--primary"
    >
      Subscribe to Weekly Alpha
    </MidasModal>
  );
}`,

  pythonSdkSnippet: `# Python SDK (pip install midas-aem)
from midas_aem import MidasClient, AsyncMidasClient

client = MidasClient(api_key="midas_live_YOUR_KEY", base_url="https://midas.pyrexxai.com")
client.subscribe(
    email="lead@acme.com", 
    name="Alex Mercer", 
    gong_id="midas",
    cadence="weekly"
)

# Async FastAPI / LangGraph Agent Integration
async with AsyncMidasClient(api_key="midas_live_YOUR_KEY", base_url="https://midas.pyrexxai.com") as async_client:
    await async_client.dispatch_campaign("campaign_cuid_123")`,

  campaignRestApi: `# 1. List All Active Campaigns
curl -H "Authorization: Bearer midas_live_YOUR_KEY" https://midas.pyrexxai.com/api/campaigns

# 2. Trigger Bounded Send Sweep (≤5 emails)
curl -X POST -H "Authorization: Bearer midas_live_YOUR_KEY" \\
  https://midas.pyrexxai.com/api/campaigns/<campaignId>/dispatch-now

# 3. Add Verified Leads to Sequence
curl -X POST https://midas.pyrexxai.com/api/campaigns/<campaignId>/leads \\
  -H "Authorization: Bearer midas_live_YOUR_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"leadIds": ["lead_123", "lead_456"]}'`,

  headlessGongsApi: `# 1. Fetch Real-Time Stats
curl -H "Authorization: Bearer midas_live_YOUR_KEY" \\
  https://midas.pyrexxai.com/api/public/town-crier/stats

# 2. Publish Broadcast Issue to Gong Subscribers
curl -X POST https://midas.pyrexxai.com/api/public/town-crier/gongs/<gongId>/broadcast \\
  -H "Authorization: Bearer midas_live_YOUR_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"subject": "Issue #42", "body": "Weekly updates...", "templateStyle": "editorial"}'`,

  webhookVerification: `// verifyMidasWebhook.ts (Node.js / Next.js)
import { MidasClient } from '@midas-aem/client';

export async function POST(req: Request) {
  const rawBody = await req.text();
  const signature = req.headers.get('x-midas-signature') || '';
  const secret = process.env.MIDAS_WEBHOOK_SECRET || '';

  const isValid = MidasClient.verifyWebhookSignature(rawBody, signature, secret);
  if (!isValid) return new Response('Invalid Signature', { status: 401 });

  const event = JSON.parse(rawBody);
  return Response.json({ received: true, event: event.event });
}`,

  developerCli: `# Headless Developer CLI (npx @midas-aem/client init)
node cli/midas.js login --key midas_live_YOUR_KEY --url https://midas.pyrexxai.com
node cli/midas.js stats
node cli/midas.js gongs list
node cli/midas.js broadcast --gong midas --subject "Issue #42" --body "Hello world..."`,
};

export const EMAIL_DESIGN_TEMPLATES = [
  {
    id: "card",
    name: "Card Envelope (Default)",
    desc: "Centered 580px rounded card with brand logo badge and subtle elevation drop shadow.",
  },
  {
    id: "editorial",
    name: "Editorial Publication",
    desc: "Long-form Substack & Beehiiv publication styling with high-contrast serif reading typography.",
  },
  {
    id: "minimal",
    name: "Minimal Accent",
    desc: "Clean top brand accent line with modern generous whitespace.",
  },
  {
    id: "plain",
    name: "Plain Conversational",
    desc: "Zero-border conversational HTML engineered for maximum primary inbox placement.",
  },
];