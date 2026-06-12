const ACCOUNTS_KEY = "meetsignal.accounts";
const SESSION_KEY = "meetsignal.session";

const demoAccounts = [
  { username: "demo", displayName: "Demo Attendee", password: "meetsignal123", role: "attendee" },
  { username: "organizer", displayName: "Organizer Demo", password: "organizer123", role: "organizer" },
];

function bytesToHex(buffer) {
  return [...new Uint8Array(buffer)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function hashPassword(password, salt) {
  const encoded = new TextEncoder().encode(`${salt}:${password}`);
  return bytesToHex(await crypto.subtle.digest("SHA-256", encoded));
}

function salt() {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return bytesToHex(bytes);
}

function readAccounts() {
  return JSON.parse(localStorage.getItem(ACCOUNTS_KEY) ?? "[]");
}

function writeAccounts(accounts) {
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
}

export async function ensureDemoAccounts() {
  const accounts = readAccounts();
  let next = accounts;
  for (const account of demoAccounts) {
    if (!next.some((item) => item.username === account.username)) {
      const accountSalt = salt();
      next = [
        ...next,
        {
          id: `auth-${account.username}`,
          username: account.username,
          displayName: account.displayName,
          role: account.role,
          salt: accountSalt,
          passwordHash: await hashPassword(account.password, accountSalt),
          createdAt: new Date().toISOString(),
        },
      ];
    }
  }
  writeAccounts(next);
}

export function getSession() {
  const username = localStorage.getItem(SESSION_KEY);
  if (!username) return null;
  const account = readAccounts().find((item) => item.username === username);
  return account ? publicAccount(account) : null;
}

export function logout() {
  localStorage.removeItem(SESSION_KEY);
}

function publicAccount(account) {
  return {
    id: account.id,
    username: account.username,
    displayName: account.displayName,
    role: account.role,
    profile: account.profile ?? null,
    hasCompletedSurvey: Boolean(account.hasCompletedSurvey),
  };
}

export function saveAccountProfile(username, profile) {
  const normalized = username.trim().toLowerCase();
  const accounts = readAccounts();
  const next = accounts.map((account) =>
    account.username === normalized
      ? {
          ...account,
          profile,
          hasCompletedSurvey: true,
        }
      : account,
  );
  writeAccounts(next);
  const updated = next.find((account) => account.username === normalized);
  return updated ? publicAccount(updated) : null;
}

export async function createAccount({ username, password, displayName }) {
  const normalized = username.trim().toLowerCase();
  if (!/^[a-z0-9_-]{3,20}$/.test(normalized)) {
    throw new Error("Username must be 3-20 characters using letters, numbers, underscores, or dashes.");
  }
  if (password.length < 8) throw new Error("Password must be at least 8 characters.");
  const accounts = readAccounts();
  if (accounts.some((account) => account.username === normalized)) {
    throw new Error("That username is already taken.");
  }
  const accountSalt = salt();
  const account = {
    id: `auth-${normalized}`,
    username: normalized,
    displayName: displayName.trim() || normalized,
    role: "attendee",
    salt: accountSalt,
    passwordHash: await hashPassword(password, accountSalt),
    createdAt: new Date().toISOString(),
  };
  writeAccounts([...accounts, account]);
  localStorage.setItem(SESSION_KEY, normalized);
  return publicAccount(account);
}

export async function login({ username, password }) {
  const normalized = username.trim().toLowerCase();
  const account = readAccounts().find((item) => item.username === normalized);
  if (!account) throw new Error("No account found for that username.");
  const hash = await hashPassword(password, account.salt);
  if (hash !== account.passwordHash) throw new Error("Incorrect password.");
  localStorage.setItem(SESSION_KEY, normalized);
  return publicAccount(account);
}
