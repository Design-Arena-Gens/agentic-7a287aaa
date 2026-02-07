import { NextRequest, NextResponse } from "next/server";
import MessagingResponse from "twilio/lib/twiml/MessagingResponse";
import { validateRequest } from "twilio/lib/webhooks/webhooks";
import { handleIncomingMessage } from "@/lib/order-flow";

export const runtime = "nodejs";

const AUTH_TOKEN = process.env.TWILIO_AUTH_TOKEN;

type ParsedParams = Record<string, string>;

function parseFormEncoded(body: string): ParsedParams {
  const params = new URLSearchParams(body);
  return Array.from(params.entries()).reduce<ParsedParams>((acc, [key, value]) => {
    acc[key] = value;
    return acc;
  }, {});
}

function validateSignature(
  signature: string | null,
  url: string,
  params: ParsedParams
): boolean {
  if (!AUTH_TOKEN || !signature) return true;
  return validateRequest(AUTH_TOKEN, signature, url, params);
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  const rawBody = await request.text();
  const params = parseFormEncoded(rawBody);

  const signature = request.headers.get("x-twilio-signature");
  if (!validateSignature(signature, request.url, params)) {
    return new NextResponse("Invalid signature", { status: 403 });
  }

  const contactId =
    params.WaId ??
    params.From ??
    params.ProfileName ??
    `anonymous-${Date.now()}`;
  const incomingBody = params.Body ?? "";

  const { messages } = await handleIncomingMessage(contactId, incomingBody);

  const response = new MessagingResponse();
  messages.forEach((messageText) => response.message(messageText));

  return new NextResponse(response.toString(), {
    status: 200,
    headers: {
      "Content-Type": "text/xml",
    },
  });
}

export async function GET(): Promise<NextResponse> {
  return NextResponse.json({
    ok: true,
    info: "Use POST with Twilio WhatsApp webhook payloads.",
  });
}
