export async function submitWaitlist({ email, earlyTest, endpoint }) {
  if (!endpoint) {
    return { ok: false, error: "Couldn't save that. Check your connection and try again." };
  }
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        email,
        early_test: Boolean(earlyTest),
      }),
    });

    if (res.status === 429) {
      return { ok: false, error: "Too many tries. Please wait a minute." };
    }
    if (res.status === 409) {
      return { ok: false, error: "You're already on the list." };
    }
    const json = await res.json().catch(() => ({}));
    if (res.ok) {
      return { ok: true };
    }
    const msg = String(json?.error || json?.message || "").toLowerCase();
    if (msg.includes("already") || msg.includes("duplicate")) {
      return { ok: false, error: "You're already on the list." };
    }
    return { ok: false, error: "Couldn't save that. Check your connection and try again." };
  } catch {
    return { ok: false, error: "Couldn't save that. Check your connection and try again." };
  }
}
