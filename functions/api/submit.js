/**
 * Cloudflare Pages Function: tips and press releases.
 * Secrets stay in the host environment. Nothing in this file is a credential.
 * Newsroom fallback matches site.config.mjs `email`.
 */

const NEWSROOM_EMAIL = "news@ranchocordovanews.org";
const MAX_TEXT = 8000;

function clean(value, max = 500) {
  return String(value ?? "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "")
    .trim()
    .slice(0, max);
}

function validEmail(value) {
  return value.length <= 200 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function httpUrl(value) {
  if (!value) return "";
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" && url.protocol !== "http:") return "";
    return url.toString().slice(0, 500);
  } catch {
    return "";
  }
}

function wantsJson(request) {
  return (request.headers.get("accept") || "").includes("application/json");
}

function payload(code, ok, message) {
  return { ok, code, message };
}

function reply(request, kind, body, status = 200) {
  if (wantsJson(request)) {
    return new Response(JSON.stringify(body), {
      status,
      headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
    });
  }
  const next = kind === "press-release" ? "/press-releases/" : "/tips/";
  const dest = new URL(next, request.url);
  dest.searchParams.set("status", body.code);
  dest.hash = "intake";
  return Response.redirect(dest.toString(), 303);
}

async function turnstileOk(request, env, token) {
  const secret = env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;
  const form = new FormData();
  form.set("secret", secret);
  form.set("response", token);
  const ip = request.headers.get("cf-connecting-ip");
  if (ip) form.set("remoteip", ip);
  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: form,
  });
  if (!response.ok) return false;
  const result = await response.json();
  return Boolean(result.success);
}

function lines(pairs) {
  return pairs
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`)
    .join("\n");
}

export async function onRequestPost(context) {
  const { request, env } = context;
  let form;
  try {
    form = await request.formData();
  } catch {
    return reply(
      request,
      "tip",
      payload("invalid", false, "Check the form and try again. A message and a valid email are required."),
      400,
    );
  }

  const kind = clean(form.get("kind"), 40);
  const destination = kind === "press-release" ? "press-release" : "tip";
  if (kind !== "tip" && kind !== "press-release") {
    return reply(
      request,
      "tip",
      payload("invalid", false, "Check the form and try again. A message and a valid email are required."),
      400,
    );
  }

  if (clean(form.get("company_website"), 200)) {
    return reply(request, destination, payload("sent", true, "Thank you. The newsroom has that message."));
  }

  let human = true;
  try {
    human = await turnstileOk(request, env, clean(form.get("cf-turnstile-response"), 2048));
  } catch {
    human = false;
  }
  if (!human) {
    return reply(
      request,
      destination,
      payload("invalid", false, "The spam check did not pass. Try again, or email the newsroom."),
      400,
    );
  }

  const email = clean(form.get("email"), 200);
  const documentUrl = httpUrl(clean(form.get("document_url"), 500));
  let subject = "";
  let text = "";

  if (kind === "press-release") {
    const organization = clean(form.get("organization"), 200);
    const contactName = clean(form.get("contact_name"), 200);
    const headline = clean(form.get("headline"), 200);
    const body = clean(form.get("body"), MAX_TEXT);
    if (!organization || !validEmail(email) || !headline || !body) {
      return reply(
        request,
        destination,
        payload("invalid", false, "Check the form and try again. A message and a valid email are required."),
        400,
      );
    }
    subject = `[Press release] ${headline}`;
    text = lines([
      ["Kind", "Press release"],
      ["Organization", organization],
      ["Contact", contactName],
      ["Email", email],
      ["Headline", headline],
      ["Document", documentUrl],
      ["Release", body],
    ]);
  } else {
    const name = clean(form.get("name"), 200);
    const phone = clean(form.get("phone"), 40);
    const message = clean(form.get("message"), MAX_TEXT);
    if (!validEmail(email) || !message) {
      return reply(
        request,
        destination,
        payload("invalid", false, "Check the form and try again. A message and a valid email are required."),
        400,
      );
    }
    subject = `[Tip] ${message.slice(0, 80)}`;
    text = lines([
      ["Kind", "Tip"],
      ["Name", name],
      ["Email", email],
      ["Phone", phone],
      ["Document", documentUrl],
      ["Message", message],
    ]);
  }

  const apiKey = env.RESEND_API_KEY;
  const from = env.INTAKE_FROM;
  if (!apiKey || !from) {
    return reply(
      request,
      destination,
      payload("closed", false, `Intake is not open yet. Email ${NEWSROOM_EMAIL}.`),
      503,
    );
  }

  const to = (env.INTAKE_TO || NEWSROOM_EMAIL)
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
  const endpoint = env.RESEND_API_URL || "https://api.resend.com/emails";

  let sent = false;
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        authorization: `Bearer ${apiKey}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        from,
        to,
        reply_to: email,
        subject,
        text,
      }),
    });
    sent = response.ok;
  } catch {
    sent = false;
  }

  if (!sent) {
    return reply(
      request,
      destination,
      payload("error", false, `We could not send that. Email ${NEWSROOM_EMAIL}.`),
      502,
    );
  }

  return reply(request, destination, payload("sent", true, "Thank you. The newsroom has that message."));
}
