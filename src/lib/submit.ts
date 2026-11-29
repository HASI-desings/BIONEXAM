/**
 * Single choke-point for every form submission on the site.
 *
 * Right now there is NO backend. Each submit:
 *   1. validates on the client (done in the components), then calls here,
 *   2. opens a pre-filled mailto: to bionexam@gmail.com as a graceful fallback,
 *   3. resolves so the UI can show its animated success state.
 *
 * TODO(backend): replace the body of `submitForm` with a real endpoint —
 * e.g. Formspree (`fetch('https://formspree.io/f/XXXX', ...)`) or a Supabase
 * insert. Keep the signature identical so no component needs to change.
 */

export interface FormPayload {
  /** Human-readable form name, used as the email subject prefix. */
  formName: string;
  /** Ordered field label → value pairs. */
  fields: Record<string, string>;
}

const CONTACT_EMAIL = 'bionexam@gmail.com';

export async function submitForm({ formName, fields }: FormPayload): Promise<{ ok: true }> {
  const subject = `[BioNexam] ${formName}`;
  const body = Object.entries(fields)
    .filter(([, v]) => v && v.trim() !== '')
    .map(([k, v]) => `${k}: ${v}`)
    .join('\n');

  // Open the user's mail client as a fallback delivery channel.
  try {
    const href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    // Use a transient anchor so pop-up blockers are less aggressive than window.open.
    const a = document.createElement('a');
    a.href = href;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    a.remove();
  } catch {
    /* no-op: never block the success state on the mail client */
  }

  // Simulate a short network round-trip for a believable success animation.
  await new Promise((r) => setTimeout(r, 650));
  return { ok: true };
}

/* ---------- shared validators ---------- */
export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
export const isPhone = (v: string) => /^[+]?[\d\s()-]{7,}$/.test(v.trim());
export const required = (v: string) => v.trim().length > 0;
