const PUBLISHABLE_PREFIXES = ["sb_publishable_", "eyJ"] as const;
const SECRET_PREFIXES = ["sb_secret_", "eyJ"] as const;

function readRequiredEnv(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

function readOptionalEnv(name: string): string | null {
  return process.env[name]?.trim() || null;
}

function assertUrl(name: string, value: string): void {
  try {
    new URL(value);
  } catch {
    throw new Error(`Invalid URL in environment variable: ${name}`);
  }
}

function hasKnownPrefix(value: string, prefixes: readonly string[]): boolean {
  return prefixes.some((prefix) => value.startsWith(prefix));
}

function isLikelySelfHostedSupabaseUrl(value: string): boolean {
  const hostname = new URL(value).hostname;
  return hostname === "localhost" || hostname === "127.0.0.1" || hostname.endsWith(".sslip.io");
}

function assertPublicKeyMatchesUrl(url: string, publishableKey: string): void {
  if (isLikelySelfHostedSupabaseUrl(url) && publishableKey.startsWith("sb_publishable_")) {
    throw new Error(
      "Self-hosted Supabase deployments behind Kong require the public anon JWT for NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY. Supabase Cloud sb_publishable_ keys will be rejected by Kong with 401 Unauthorized.",
    );
  }
}

export function getBrowserSupabaseConfig(): { url: string; publishableKey: string } {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();
  if (!url) {
    throw new Error("Missing required environment variable: NEXT_PUBLIC_SUPABASE_URL");
  }
  if (!publishableKey) {
    throw new Error("Missing required environment variable: NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY");
  }
  assertUrl("NEXT_PUBLIC_SUPABASE_URL", url);
  if (!hasKnownPrefix(publishableKey, PUBLISHABLE_PREFIXES)) {
    throw new Error("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY does not look like a Supabase publishable key.");
  }
  assertPublicKeyMatchesUrl(url, publishableKey);
  return { url, publishableKey };
}

export function getServerSupabaseConfig(): {
  url: string;
  publishableKey: string;
  secretKey: string;
  storageBucket: string;
} {
  const browser = getBrowserSupabaseConfig();
  const secretKey = readRequiredEnv("SUPABASE_SECRET_KEY");
  const storageBucket = readRequiredEnv("SUPABASE_STORAGE_BUCKET");
  if (secretKey === browser.publishableKey || secretKey.startsWith("sb_publishable_")) {
    throw new Error("SUPABASE_SECRET_KEY must not be the publishable key.");
  }
  if (!hasKnownPrefix(secretKey, SECRET_PREFIXES)) {
    throw new Error("SUPABASE_SECRET_KEY does not look like a Supabase secret key.");
  }
  return {
    ...browser,
    secretKey,
    storageBucket,
  };
}

export function isHealthcheckEnabled(): boolean {
  return process.env.HEALTHCHECK_ENABLED !== "false";
}

export function getAppUrl(): string {
  const value = readRequiredEnv("NEXT_PUBLIC_APP_URL");
  assertUrl("NEXT_PUBLIC_APP_URL", value);
  return value.replace(/\/$/, "");
}

export function getStripeServerConfig(): {
  secretKey: string;
  webhookSecret: string;
  carePlanPriceId: string;
  appUrl: string;
} {
  const secretKey = readRequiredEnv("STRIPE_SECRET_KEY");
  const webhookSecret = readRequiredEnv("STRIPE_WEBHOOK_SECRET");
  const carePlanPriceId = readRequiredEnv("STRIPE_CARE_PLAN_PRICE_ID");
  if (!secretKey.startsWith("sk_")) {
    throw new Error("STRIPE_SECRET_KEY must be a Stripe secret key.");
  }
  if (!webhookSecret.startsWith("whsec_")) {
    throw new Error("STRIPE_WEBHOOK_SECRET must be a Stripe webhook signing secret.");
  }
  if (!carePlanPriceId.startsWith("price_")) {
    throw new Error("STRIPE_CARE_PLAN_PRICE_ID must be an active recurring Stripe Price ID.");
  }
  return { secretKey, webhookSecret, carePlanPriceId, appUrl: getAppUrl() };
}

export function getStripeSupporterPriceId(): string {
  const supporterPriceId = readRequiredEnv("STRIPE_SUPPORTER_PRICE_ID");
  if (!supporterPriceId.startsWith("price_")) {
    throw new Error("STRIPE_SUPPORTER_PRICE_ID must be an active recurring Stripe Price ID.");
  }
  return supporterPriceId;
}

export function getOptionalStripeSupporterPriceId(): string | null {
  const supporterPriceId = readOptionalEnv("STRIPE_SUPPORTER_PRICE_ID");
  return supporterPriceId?.startsWith("price_") ? supporterPriceId : null;
}
