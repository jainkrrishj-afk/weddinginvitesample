import { wedding } from '../config/wedding';

export interface RsvpReply {
  name: string; phone: string; email: string; events: string[];
  guests: number; dietary: string; message: string;
}
export interface RsvpResult { delivered: boolean }

/**
 * The single integration point for replies.
 * Demo mode stores the reply in this browser and reports delivered: false, so the
 * page never claims the couple received it. For a real client, set rsvp.mode to
 * 'live' and rsvp.endpoint to an HTTPS endpoint, or swap the fetch for a
 * Firebase / Supabase insert. Return delivered: true only after the server confirms.
 */
export async function submitRsvp(reply: RsvpReply): Promise<RsvpResult> {
  if (wedding.rsvp.mode === 'live' && wedding.rsvp.endpoint) {
    const res = await fetch(wedding.rsvp.endpoint, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(reply),
    });
    if (!res.ok) throw new Error(`RSVP failed with status ${res.status}`);
    return { delivered: true };
  }
  try { localStorage.setItem('wedding-rsvp-demo', JSON.stringify(reply)); } catch { /* storage unavailable */ }
  return { delivered: false };
}
