import Link from "next/link";
import { formatMenuForWhatsApp, menu } from "@/lib/menu";

export default function Home() {
  return (
    <div className="min-h-screen bg-amber-50 text-zinc-900">
      <header className="bg-white/80 backdrop-blur border-b border-amber-100">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-amber-600">
              Osteria Aurora
            </p>
            <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">
              WhatsApp ordering that feels like your best host.
            </h1>
            <p className="mt-4 text-lg text-zinc-600">
              A tailored chatbot that guides guests through your menu, captures
              dietary notes, and hands confirmed orders to your team—without
              asking anyone to download an app.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="#integration"
                className="rounded-full bg-zinc-900 px-6 py-2 text-sm font-semibold text-white transition hover:bg-zinc-700"
              >
                Connect to Twilio
              </Link>
              <Link
                href="#demo"
                className="rounded-full border border-zinc-800 px-6 py-2 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-900 hover:text-white"
              >
                View the flow
              </Link>
            </div>
          </div>
          <div className="w-full max-w-md rounded-3xl border border-amber-100 bg-white p-6 shadow-xl shadow-amber-100/60">
            <h2 className="text-sm font-semibold text-amber-600">
              Guest Chat Preview
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-700">
              <p>
                <span className="font-semibold text-amber-700">Bot</span>: Ciao!
                Thanks for messaging Osteria Aurora. May I have a name for the
                order?
              </p>
              <p>
                <span className="font-semibold text-zinc-900">Guest</span>: Mia
              </p>
              <p>
                <span className="font-semibold text-amber-700">Bot</span>: Great,
                Mia! Reply with an item code like F1 2 to add two Margherita
                Pizzas. Send <em>done</em> when you&apos;re finished.
              </p>
              <p>
                <span className="font-semibold text-zinc-900">Guest</span>: F2 1
              </p>
              <p>
                <span className="font-semibold text-amber-700">Bot</span>: Got
                it! Truffle Mushroom Pizza x1. Any special notes? Reply with the
                details or type <em>skip</em>.
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 pb-24">
        <section id="features" className="grid gap-8 py-16 lg:grid-cols-3">
          <FeatureCard
            title="Structured order capture"
            description="Collect names, menu selections, and per-item notes with a conversational flow built specifically for hospitality."
          />
          <FeatureCard
            title="Kitchen-ready summaries"
            description="Generate a clean order digest ready for your kitchen screen, POS, or staff WhatsApp thread."
          />
          <FeatureCard
            title="Menu driven prompts"
            description="Guests pick from your actual dishes using short codes, so you never receive vague or incomplete requests."
          />
        </section>

        <section
          id="menu"
          className="rounded-3xl border border-amber-100 bg-white p-8 shadow-lg shadow-amber-100/40"
        >
          <h2 className="text-2xl font-semibold text-zinc-900">
            Live menu reference
          </h2>
          <p className="mt-2 text-sm text-zinc-600">
            Update once in code (or wire it to your CMS) and the chatbot will
            always mirror your dining room offerings.
          </p>
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            {menu.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-zinc-200 bg-amber-50/50 p-5"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-500">
                  {item.category === "food" ? "Food" : "Drink"}
                </p>
                <div className="mt-2 flex items-baseline justify-between">
                  <h3 className="text-lg font-semibold">{item.name}</h3>
                  <span className="text-sm font-semibold text-amber-600">
                    ${item.price}
                  </span>
                </div>
                <p className="mt-2 text-sm text-zinc-600">{item.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-2xl bg-zinc-900 p-6 text-sm text-amber-100">
            <p className="font-semibold uppercase tracking-[0.4em] text-amber-400">
              WhatsApp prompt
            </p>
            <pre className="mt-3 whitespace-pre-wrap leading-relaxed text-amber-50">
              {formatMenuForWhatsApp()}
            </pre>
          </div>
        </section>

        <section
          id="integration"
          className="mt-20 grid gap-12 rounded-3xl border border-amber-100 bg-white p-8 shadow-lg shadow-amber-100/40 lg:grid-cols-[1.1fr,0.9fr]"
        >
          <div>
            <h2 className="text-2xl font-semibold text-zinc-900">
              Deploy + connect to Twilio in minutes
            </h2>
            <ol className="mt-6 space-y-5 text-sm leading-relaxed text-zinc-700">
              <li>
                1. Configure environment variables on Vercel for{" "}
                <code className="rounded bg-amber-100 px-1 py-0.5 text-xs">
                  TWILIO_ACCOUNT_SID
                </code>
                ,{" "}
                <code className="rounded bg-amber-100 px-1 py-0.5 text-xs">
                  TWILIO_AUTH_TOKEN
                </code>
                , and (optionally){" "}
                <code className="rounded bg-amber-100 px-1 py-0.5 text-xs">
                  TWILIO_WHATSAPP_NUMBER
                </code>
                .
              </li>
              <li>
                2. Create a WhatsApp Sender in Twilio and point its incoming
                webhook to{" "}
                <code className="rounded bg-amber-100 px-1 py-0.5 text-xs">
                  /api/whatsapp
                </code>{" "}
                of this deployment.
              </li>
              <li>
                3. Forward confirmed orders to your kitchen via email, Slack, or
                POS using the API stub inside{" "}
                <code className="rounded bg-amber-100 px-1 py-0.5 text-xs">
                  src/app/api/whatsapp/route.ts
                </code>
                .
              </li>
              <li>
                4. Adjust{" "}
                <code className="rounded bg-amber-100 px-1 py-0.5 text-xs">
                  src/lib/menu.ts
                </code>{" "}
                to match nightly specials or programmatically hydrate from your
                inventory system.
              </li>
            </ol>
            <p className="mt-6 text-sm text-zinc-600">
              Every conversation is validated with Twilio signatures (when the
              token is present) and stored via Vercel KV to maintain state
              between WhatsApp messages.
            </p>
          </div>
          <div
            id="demo"
            className="rounded-2xl border border-amber-100 bg-amber-50/60 p-6 text-sm text-zinc-700"
          >
            <h3 className="text-lg font-semibold text-amber-700">
              Conversation outcome
            </h3>
            <p className="mt-3">
              Guests receive a structured summary to confirm before you mark the
              order incoming. The same payload can be mirrored to your kitchen
              dashboard or staff WhatsApp thread.
            </p>
            <div className="mt-4 rounded-2xl bg-white/90 p-4 shadow-inner">
              <p className="text-xs font-semibold uppercase tracking-[0.4em] text-zinc-500">
                Sample summary
              </p>
              <pre className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-zinc-800">
{`Order for: Mia
1. Truffle Mushroom Pizza x1 - $16

Subtotal: $16`}
              </pre>
            </div>
            <p className="mt-4 text-xs text-zinc-500">
              Tip: connect a Zapier or Make scenario to send the output directly
              to your existing kitchen queue.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

type FeatureCardProps = {
  title: string;
  description: string;
};

function FeatureCard({ title, description }: FeatureCardProps) {
  return (
    <div className="rounded-3xl border border-amber-100 bg-white p-6 shadow-lg shadow-amber-100/40">
      <h3 className="text-lg font-semibold text-zinc-900">{title}</h3>
      <p className="mt-3 text-sm text-zinc-600">{description}</p>
    </div>
  );
}
