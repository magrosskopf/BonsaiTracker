import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { AUTH_REQUIRED_REDIRECT } from "@/lib/auth/use-require-auth";
import {
  AUTH_CALLBACK_PATH,
  EMAIL_PASSWORD_LOGIN_LABEL,
  EMAIL_PASSWORD_SIGNUP_LABEL,
  GOOGLE_LOGIN_LABELS,
  MAGIC_LINK_FALLBACK_LABEL,
  PASSWORD_RESET_LABEL,
  getAuthCallbackUrl,
  getAuthErrorMessage,
  getForwardedAuthCallbackPath,
  getGoogleLoginLabel,
  getAuthModeTitle,
  getRequestedAuthMode,
  normalizeAuthEmail,
  validatePasswordSignup,
} from "@/pages/login";

const repoRoot = process.cwd();

test("login page exposes Google and email/password as standard auth options", () => {
  assert.deepEqual(GOOGLE_LOGIN_LABELS, {
    login: "Mit Google anmelden",
    signup: "Mit Google registrieren",
  });
  assert.equal(getGoogleLoginLabel("login"), "Mit Google anmelden");
  assert.equal(getGoogleLoginLabel("signup"), "Mit Google registrieren");
  assert.equal(getGoogleLoginLabel("reset"), "Mit Google anmelden");
  assert.equal(EMAIL_PASSWORD_LOGIN_LABEL, "Mit E-Mail anmelden");
  assert.equal(EMAIL_PASSWORD_SIGNUP_LABEL, "Mit E-Mail registrieren");
  assert.equal(PASSWORD_RESET_LABEL, "Passwort vergessen?");
});

test("login page keeps Magic Link wording as fallback instead of primary email CTA", () => {
  assert.equal(MAGIC_LINK_FALLBACK_LABEL, "Login-Link per E-Mail senden");
  assert.notEqual(MAGIC_LINK_FALLBACK_LABEL, EMAIL_PASSWORD_LOGIN_LABEL);
});

test("login page builds Supabase auth callback URLs from the current origin", () => {
  assert.equal(AUTH_CALLBACK_PATH, "/auth/callback");
  assert.equal(getAuthCallbackUrl("http://localhost:3000"), "http://localhost:3000/auth/callback");
  assert.equal(getAuthCallbackUrl("http://localhost:3000/"), "http://localhost:3000/auth/callback");
});

test("login page forwards misplaced Supabase auth callback codes to the callback route", () => {
  assert.equal(getForwardedAuthCallbackPath({}), null);
  assert.equal(getForwardedAuthCallbackPath({ code: "oauth-code" }), "/auth/callback?code=oauth-code");
  assert.equal(
    getForwardedAuthCallbackPath({ code: ["oauth-code", "ignored"], type: "recovery" }),
    "/auth/callback?code=oauth-code&type=recovery",
  );
});

test("login page maps known auth errors to actionable messages", () => {
  const accessDeniedMessage = getAuthErrorMessage("AccessDenied") ?? "";
  assert.match(accessDeniedMessage, /Zugriff wurde abgelehnt/);
  assert.doesNotMatch(accessDeniedMessage, /Beta|Warteliste|Whitelist|Freigabe/i);
  assert.match(getAuthErrorMessage("OAuthAccountNotLinked") ?? "", /bereits ein Zugang/);
  assert.match(getAuthErrorMessage("Configuration") ?? "", /nicht vollständig konfiguriert/);
  assert.equal(getAuthErrorMessage(undefined), null);
  assert.equal(getAuthErrorMessage(["AccessDenied"]), getAuthErrorMessage("AccessDenied"));
});

test("login page normalizes auth email before Supabase calls", () => {
  assert.equal(normalizeAuthEmail("  USER@Example.COM "), "user@example.com");
});

test("login page validates email/password signup passwords client-side", () => {
  assert.match(validatePasswordSignup("1234567", "1234567") ?? "", /mindestens 8 Zeichen/);
  assert.match(validatePasswordSignup("12345678", "abcdefgh") ?? "", /stimmen nicht/);
  assert.equal(validatePasswordSignup("12345678", "12345678"), null);
});

test("login page exposes stable titles for auth modes", () => {
  assert.equal(getAuthModeTitle("login"), EMAIL_PASSWORD_LOGIN_LABEL);
  assert.equal(getAuthModeTitle("signup"), EMAIL_PASSWORD_SIGNUP_LABEL);
  assert.equal(getAuthModeTitle("reset"), "Passwort zurücksetzen");
});

test("login page opens registration only for the explicit signup mode", () => {
  assert.equal(getRequestedAuthMode("signup"), "signup");
  assert.equal(getRequestedAuthMode(["signup"]), "signup");
  assert.equal(getRequestedAuthMode(undefined), "login");
  assert.equal(getRequestedAuthMode("reset"), "login");
});

test("login page uses direct Supabase auth calls without signup precheck", () => {
  const source = readFileSync(join(repoRoot, "pages", "login.tsx"), "utf8");

  assert.match(source, /signInWithPassword/);
  assert.match(source, /signUp/);
  assert.match(source, /resetPasswordForEmail/);
  assert.match(source, /getGoogleLoginLabel\(authMode\)/);
  assert.doesNotMatch(source, /apiFetch\("\/api\/auth\/precheck"/);
  assert.doesNotMatch(source, /WaitlistRequestForm/);
  assert.doesNotMatch(source, /Warteliste|Whitelist|Beta-Zugang|geschlossene Beta|Freigabe/);
});

test("login page places Google action below auth mode switch", () => {
  const source = readFileSync(join(repoRoot, "pages", "login.tsx"), "utf8");
  const switchPosition = source.indexOf('className="join grid grid-cols-2"');
  const googlePosition = source.indexOf("getGoogleLoginLabel(authMode)");

  assert.notEqual(switchPosition, -1);
  assert.notEqual(googlePosition, -1);
  assert.ok(switchPosition < googlePosition);
});

test("login page uses a consistent auth field layout for email and password inputs", () => {
  const source = readFileSync(join(repoRoot, "pages", "login.tsx"), "utf8");

  assert.match(source, /function AuthField/);
  assert.match(source, /input input-bordered input-lg w-full/);
  assert.match(source, /md:grid-cols-2/);
  assert.match(source, /md:col-span-2/);
  assert.match(source, /label="E-Mail-Adresse"/);
  assert.match(source, /label="Passwort bestätigen"/);
});

test("waitlist page is no longer part of the app surface", () => {
  const source = readFileSync(join(repoRoot, "pages", "index.tsx"), "utf8");

  assert.equal(existsSync(join(repoRoot, "pages", "waitlist.tsx")), false);
  assert.equal(source.includes('href="/waitlist"'), false);
  assert.equal(source.includes("WaitlistRequestForm"), false);
});

test("home page keeps marketing and authentication on separate routes", () => {
  const homeSource = readFileSync(join(repoRoot, "pages", "index.tsx"), "utf8");
  const loginSource = readFileSync(join(repoRoot, "pages", "login.tsx"), "utf8");

  assert.doesNotMatch(homeSource, /signInWithPassword|signInWithOAuth|resetPasswordForEmail/);
  assert.doesNotMatch(homeSource, /Anmelden oder Konto erstellen/);
  assert.match(homeSource, /href="\/login"/);
  assert.match(homeSource, /href="\/login\?mode=signup"/);
  assert.match(loginSource, /Anmelden oder Konto erstellen/);
  assert.match(loginSource, /href="\/"/);
  assert.equal(AUTH_REQUIRED_REDIRECT, "/login");
});

test("home page explains the Plus care-plan value and its limits without a hard-coded price", () => {
  const source = readFileSync(join(repoRoot, "pages", "index.tsx"), "utf8");

  assert.match(source, /Bonsai Tracker Plus/);
  assert.match(source, /12 Monate/);
  assert.match(source, /System-Reminder/);
  assert.match(source, /typische Zeitfenster/);
  assert.match(source, /keine Gieß-Erinnerungen/);
  assert.match(source, /eigenen Baum/);
  assert.match(source, /offer\.priceLabel/);
  assert.doesNotMatch(source, /19,99/);
});

test("home page navigation links to each public information section", () => {
  const source = readFileSync(join(repoRoot, "pages", "index.tsx"), "utf8");
  const pricesLinkPosition = source.indexOf('href="#preise"');
  const featuresLinkPosition = source.indexOf('href="#funktionen"');
  const faqLinkPosition = source.indexOf('href="#faq"');

  assert.match(source, /<nav[^>]+aria-label="Startseiten-Navigation"/);
  assert.notEqual(pricesLinkPosition, -1);
  assert.notEqual(featuresLinkPosition, -1);
  assert.notEqual(faqLinkPosition, -1);
  assert.ok(pricesLinkPosition < featuresLinkPosition);
  assert.ok(featuresLinkPosition < faqLinkPosition);
  assert.equal(source.match(/id="preise"/g)?.length, 1);
  assert.equal(source.match(/id="funktionen"/g)?.length, 1);
  assert.equal(source.match(/id="faq"/g)?.length, 1);
  assert.match(source, /<nav[^>]+className="[^"]*flex-wrap/);
});
