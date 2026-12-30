import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Minus, Plus } from 'lucide-react';
import { wedding } from '../config/wedding';
import { submitRsvp, type RsvpReply } from '../services/rsvp';
import { art } from '../lib/ornament';
import { Unfurl } from '../components/Unfurl';
import { Monogram } from '../components/Monogram';

const cfg = wedding.rsvp;
const empty: RsvpReply = { name: '', phone: '', email: '', events: [], guests: 1, dietary: cfg.dietary[0], message: '' };
const KEY = 'wedding-rsvp-draft';
const draft = (): RsvpReply => { try { return { ...empty, ...JSON.parse(sessionStorage.getItem(KEY) ?? '{}') }; } catch { return empty; } };

type Errors = Partial<Record<keyof RsvpReply, string>>;
function validate(v: RsvpReply): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = 'Please enter your name.';
  const digits = v.phone.replace(/\D/g, '').length;
  if (digits < 8 || digits > 15 || !/^[+\d\s()-]+$/.test(v.phone)) e.phone = 'Enter a phone number with 8 to 15 digits.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Enter an email address like name@example.com.';
  if (!v.events.length) e.events = 'Choose at least one celebration.';
  return e;
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: ReactNode }) {
  return <div className="field" data-error={!!error}><label htmlFor={id}>{label}</label>{children}<ErrorLine id={id} error={error} /></div>;
}
const ErrorLine = ({ id, error }: { id: string; error?: string }) => <p className="err" id={`${id}-err`} role={error ? 'alert' : undefined}>{error}</p>;

export function RSVPForm() {
  const [v, setV] = useState<RsvpReply>(draft);
  const [errors, setErrors] = useState<Errors>({});
  const [tried, setTried] = useState(false);
  const [state, setState] = useState<'idle' | 'sending' | 'failed' | 'done'>('idle');
  const [delivered, setDelivered] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLHeadingElement>(null);

  useEffect(() => { try { sessionStorage.setItem(KEY, JSON.stringify(v)); } catch { /* storage unavailable */ } }, [v]);
  useEffect(() => {
    if (state !== 'done') return;
    const t = setTimeout(() => {
      done.current?.focus({ preventScroll: true });
      done.current?.closest('.reply-card')?.scrollIntoView({ block: 'center' });
    }, 560);
    return () => clearTimeout(t);
  }, [state]);
  const set = <K extends keyof RsvpReply>(k: K, x: RsvpReply[K]) => {
    const next = { ...v, [k]: x };
    setV(next);
    if (tried) setErrors(validate(next));
  };
  const submit = async (e: FormEvent) => {
    e.preventDefault(); setTried(true);
    const errs = validate(v); setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) { form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus(); return; }
    setState('sending');
    try { const r = await submitRsvp({ ...v, name: v.name.trim(), email: v.email.trim() }); setDelivered(r.delivered); setState('done'); }
    catch { setState('failed'); }
  };
  const field = (k: 'name' | 'phone' | 'email') => ({ id: `rsvp-${k}`, name: k, value: v[k], onChange: (e: React.ChangeEvent<HTMLInputElement>) => set(k, e.target.value), 'aria-invalid': !!errors[k], 'aria-describedby': `rsvp-${k}-err` });
  const attending = wedding.events.filter((e) => v.events.includes(e.id));

  return (
    <section id="rsvp" className="rsvp" aria-labelledby="rsvp-h">
      <div className="rsvp-side">
        <Unfurl id="rsvp-h" text={cfg.heading} className="display" />
        <p>{cfg.intro}</p><p className="rsvp-by">{cfg.deadline}</p>
        <img src={art('trumpeter')} alt="" width="481" height="702" loading="lazy" />
      </div>
      <div className="reply-card">
        <AnimatePresence mode="wait" initial={false}>
          {state !== 'done' ? (
            <motion.form key="form" ref={form} noValidate onSubmit={submit} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.45 }}>
              <Field id="rsvp-name" label="Guest name" error={errors.name}><input type="text" autoComplete="name" {...field('name')} /></Field>
              <div className="two">
                <Field id="rsvp-phone" label="Phone number" error={errors.phone}><input type="tel" autoComplete="tel" placeholder="+91" {...field('phone')} /></Field>
                <Field id="rsvp-email" label="Email address" error={errors.email}><input type="email" autoComplete="email" {...field('email')} /></Field>
              </div>
              <fieldset aria-describedby="rsvp-events-err" data-error={!!errors.events}>
                <legend>Which events will you attend?</legend>
                <div className="checks">
                  {wedding.events.map((e) => {
                    const on = v.events.includes(e.id);
                    return (
                      <label key={e.id} className="check" data-on={on}>
                        <input type="checkbox" name="events" value={e.id} checked={on} onChange={() => set('events', on ? v.events.filter((x) => x !== e.id) : [...v.events, e.id])} />
                        <svg viewBox="-24 -24 48 48" aria-hidden="true"><rect x="-15" y="-15" width="30" height="30" transform="rotate(45)" /><g>{Array.from({ length: 8 }, (_, i) => <path key={i} transform={`rotate(${i * 45})`} d="M0-3C-6-8-5-14 0-18 5-14 6-8 0-3Z" />)}</g></svg>
                        <span>{e.name}<small>{e.date.split(',')[0]}</small></span>
                      </label>
                    );
                  })}
                </div>
                <ErrorLine id="rsvp-events" error={errors.events} />
              </fieldset>
              <div className="two">
                <div className="field"><span className="lab" id="guests-l">Number of guests</span>
                  <div className="stepper" role="group" aria-labelledby="guests-l">
                    <button type="button" aria-label="One fewer guest" disabled={v.guests <= 1} onClick={() => set('guests', v.guests - 1)}><Minus size={18} strokeWidth={1.5} /></button>
                    <output aria-live="polite">{v.guests}</output>
                    <button type="button" aria-label="One more guest" disabled={v.guests >= cfg.maxGuests} onClick={() => set('guests', v.guests + 1)}><Plus size={18} strokeWidth={1.5} /></button>
                  </div>
                </div>
                <div className="field"><label htmlFor="rsvp-diet">Dietary preferences</label>
                  <select id="rsvp-diet" value={v.dietary} onChange={(e) => set('dietary', e.target.value)}>{cfg.dietary.map((d) => <option key={d}>{d}</option>)}</select>
                </div>
              </div>
              <div className="field"><label htmlFor="rsvp-message">A personal message for the couple (optional)</label><textarea id="rsvp-message" rows={3} maxLength={600} value={v.message} onChange={(e) => set('message', e.target.value)} /></div>
              {state === 'failed' && <p className="err" role="alert">Your reply did not go through. Check your connection and try again.</p>}
              <button type="submit" className="btn-seal" disabled={state === 'sending'}>{state === 'sending' ? 'Sealing…' : 'Seal my reply'}</button>
              {cfg.mode === 'demo' && <p className="demo-note">Demonstration form. Replies stay in this browser and are not sent to anyone.</p>}
            </motion.form>
          ) : (
            <motion.div key="done" className="reply-done" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
              <motion.span className="done-seal" initial={{ scale: 1.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.25, duration: 0.5, ease: [0.3, 0, 0.2, 1] }}><img src={art('seal')} alt="" width="480" height="480" /><Monogram className="seal-mono" /></motion.span>
              <h3 ref={done} tabIndex={-1}>Thank you, {v.name.trim().split(' ')[0]}</h3>
              <p>{v.guests === 1 ? 'One seat' : `${v.guests} seats`} for {attending.map((e) => e.name).join(', ').replace(/, ([^,]*)$/, ' and $1')}.</p>
              <p className="demo-note">{delivered ? 'Your reply has been received.' : 'This is a demonstration, so your reply is saved in this browser only. It has not been sent to the couple.'}</p>
              <button type="button" className="btn-line" onClick={() => setState('idle')}>Change my reply</button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
