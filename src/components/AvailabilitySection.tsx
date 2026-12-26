import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Calendar, CheckCircle2, Copy, Edit3, MessageCircle, Users } from 'lucide-react';
import { propertyConfig } from '../config/propertyConfig';

interface AvailabilitySectionProps {
  selectedVilla: string;
}

interface FormState {
  preferredVilla: string;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  guestName: string;
  phone: string;
  message: string;
}

interface PreparedEnquiry {
  summaryText: string;
  whatsappUrl: string;
  nights: number;
  data: FormState;
}

function getTodayISO(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function calcNights(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 0;
  const start = new Date(`${checkIn}T00:00:00`);
  const end = new Date(`${checkOut}T00:00:00`);
  const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 0;
}

export function AvailabilitySection({ selectedVilla }: AvailabilitySectionProps) {
  const today = useMemo(() => getTodayISO(), []);

  const [form, setForm] = useState<FormState>({
    preferredVilla: selectedVilla || propertyConfig.accommodations[0].name,
    checkIn: '',
    checkOut: '',
    adults: 4,
    children: 0,
    guestName: '',
    phone: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [prepared, setPrepared] = useState<PreparedEnquiry | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedVilla) {
      setForm((prev) => ({ ...prev, preferredVilla: selectedVilla }));
      setPrepared(null);
    }
  }, [selectedVilla]);

  const liveNights = calcNights(form.checkIn, form.checkOut);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.checkIn) {
      nextErrors.checkIn = 'Please select a check-in date.';
    } else if (form.checkIn < today) {
      nextErrors.checkIn = 'Check-in date cannot be in the past.';
    }

    if (!form.checkOut) {
      nextErrors.checkOut = 'Please select a check-out date.';
    } else if (form.checkIn && form.checkOut <= form.checkIn) {
      nextErrors.checkOut = 'Check-out must be after check-in.';
    }

    if (!form.adults || form.adults < 1 || form.adults > 20) {
      nextErrors.adults = 'Please enter between 1 and 20 adults.';
    }
    if (form.children < 0 || form.children > 15) {
      nextErrors.children = 'Please enter a valid number of children.';
    }
    if (!form.guestName.trim() || form.guestName.trim().length < 2) {
      nextErrors.guestName = 'Please enter your full name.';
    }

    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone or WhatsApp number.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const nights = calcNights(form.checkIn, form.checkOut);
    const lines = [
      `Hello Beach Bliss Villas,`,
      `I would like to check availability for a private stay (enquiry only, not a confirmed booking):`,
      ``,
      `• Preferred Unit: ${form.preferredVilla}`,
      `• Check-in: ${form.checkIn} (from ${propertyConfig.checkInOut.checkIn})`,
      `• Check-out: ${form.checkOut} (by ${propertyConfig.checkInOut.checkOut})`,
      `• Duration: ${nights} night${nights === 1 ? '' : 's'}`,
      `• Guests: ${form.adults} adult${form.adults === 1 ? '' : 's'}${form.children > 0 ? `, ${form.children} child${form.children === 1 ? '' : 'ren'}` : ''}`,
      `• Name: ${form.guestName.trim()}`,
      `• Phone: ${form.phone.trim()}`,
    ];

    if (form.message.trim()) {
      lines.push(`• Message: ${form.message.trim()}`);
    }
    lines.push(``, `Please share availability and best direct tariff. Thank you.`);

    const summaryText = lines.join('\n');
    const whatsappUrl = `https://wa.me/${propertyConfig.contact.whatsappNumber}?text=${encodeURIComponent(
      summaryText,
    )}`;

    setCopied(false);
    setPrepared({ summaryText, whatsappUrl, nights, data: { ...form } });
  };

  const handleCopy = async () => {
    if (!prepared) return;
    try {
      await navigator.clipboard.writeText(prepared.summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const inputClass =
    'mt-1.5 w-full border border-[#D8CFC2] bg-[#FAF7F2] px-3.5 py-3 text-[0.9rem] text-[#18242B] placeholder:text-[#56636B]/60 focus:border-[#0E2A3A] focus:outline-none';

  return (
    <section
      id="availability"
      className="border-t border-[#E7DED0] bg-[#FAF7F2] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Guidance Column */}
          <div className="lg:col-span-5">
            <p className="eyebrow">Reservation Enquiry</p>
            <h2 className="mt-4 font-serif text-[2.2rem] leading-[1.12] text-[#0E2A3A] sm:text-[2.85rem]">
              Check availability directly with the property.
            </h2>
            <p className="mt-4 text-[0.94rem] leading-[1.78] text-[#56636B]">
              Share your preferred dates and group size below. We will format a ready-to-send
              WhatsApp enquiry for the Beach Bliss Villas team so they can confirm live unit
              availability and direct pricing.
            </p>

            <div className="mt-8 space-y-5 border-t border-[#D8CFC2] pt-7">
              <div className="flex items-start gap-3">
                <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#3D6B66]" aria-hidden="true" />
                <div>
                  <p className="text-[0.82rem] font-semibold text-[#0E2A3A]">
                    Standard Check-In & Check-Out
                  </p>
                  <p className="mt-0.5 text-[0.8rem] text-[#56636B]">
                    Check-in from {propertyConfig.checkInOut.checkIn} · Check-out by{' '}
                    {propertyConfig.checkInOut.checkOut}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Users className="mt-0.5 h-4 w-4 shrink-0 text-[#3D6B66]" aria-hidden="true" />
                <div>
                  <p className="text-[0.82rem] font-semibold text-[#0E2A3A]">
                    Flexible Whole-Place Units
                  </p>
                  <p className="mt-0.5 text-[0.8rem] text-[#56636B]">
                    Choose from 3BHK units accommodating 8–10 guests, or Unit B5 for larger groups
                    of up to 15 guests.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#3D6B66]" aria-hidden="true" />
                <div>
                  <p className="text-[0.82rem] font-semibold text-[#0E2A3A]">
                    Enquiry Only — No Instant Charge
                  </p>
                  <p className="mt-0.5 text-[0.8rem] text-[#56636B]">
                    Submitting this form prepares your WhatsApp message. Your stay is confirmed only
                    after the owner replies and approves your dates.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form / Confirmation Column */}
          <div className="lg:col-span-7">
            <div className="border border-[#D8CFC2] bg-[#F2ECE2] p-6 sm:p-9 lg:p-11">
              {prepared ? (
                <div className="space-y-6" role="status" aria-live="polite">
                  <div className="flex items-start gap-3 border-b border-[#D8CFC2] pb-5">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 stroke-[1.6] text-[#3D6B66]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-[0.68rem] font-semibold tracking-[0.2em] text-[#3D6B66] uppercase">
                        Enquiry Ready · Not Yet Confirmed
                      </p>
                      <h3 className="mt-1 font-serif text-2xl text-[#0E2A3A] sm:text-3xl">
                        Your WhatsApp enquiry is ready to send.
                      </h3>
                      <p className="mt-2 text-[0.84rem] leading-relaxed text-[#56636B]">
                        This is an availability enquiry only — your booking is{' '}
                        <strong className="font-semibold text-[#18242B]">not confirmed</strong>{' '}
                        until Beach Bliss Villas responds directly with availability and tariff.
                      </p>
                    </div>
                  </div>

                  <pre className="overflow-x-auto whitespace-pre-wrap border border-[#D8CFC2] bg-[#FAF7F2] p-4 font-sans text-[0.82rem] leading-relaxed text-[#18242B]">
                    {prepared.summaryText}
                  </pre>

                  <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <a
                      href={prepared.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2.5 bg-[#0E2A3A] px-6 py-3.5 text-[0.74rem] font-semibold tracking-[0.16em] text-[#FAF7F2] uppercase transition-colors hover:bg-[#193E52]"
                    >
                      <MessageCircle className="h-4 w-4 stroke-[1.6]" aria-hidden="true" />
                      <span>Send via WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex cursor-pointer items-center justify-center gap-2 border border-[#0E2A3A] bg-transparent px-5 py-3.5 text-[0.74rem] font-semibold tracking-[0.16em] text-[#0E2A3A] uppercase transition-colors hover:bg-[#0E2A3A] hover:text-[#FAF7F2]"
                    >
                      <Copy className="h-4 w-4 stroke-[1.6]" aria-hidden="true" />
                      <span>{copied ? 'Copied!' : 'Copy Enquiry Text'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPrepared(null)}
                      className="inline-flex cursor-pointer items-center justify-center gap-2 px-4 py-3.5 text-[0.74rem] font-semibold tracking-[0.14em] text-[#3D6B66] uppercase underline underline-offset-4 hover:text-[#0E2A3A]"
                    >
                      <Edit3 className="h-3.5 w-3.5 stroke-[1.6]" aria-hidden="true" />
                      <span>Edit Enquiry</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <label
                      htmlFor="preferredVilla"
                      className="block text-[0.68rem] font-semibold tracking-[0.18em] text-[#0E2A3A] uppercase"
                    >
                      Preferred Villa / Unit
                    </label>
                    <select
                      id="preferredVilla"
                      value={form.preferredVilla}
                      onChange={(e) => setForm((p) => ({ ...p, preferredVilla: e.target.value }))}
                      className={inputClass}
                    >
                      {propertyConfig.accommodations.map((u) => (
                        <option key={u.id} value={u.name}>
                          {u.name} ({u.maxGuestsLabel})
                        </option>
                      ))}
                      <option value="Any Available 3BHK Villa">
                        No preference — any available 3BHK unit
                      </option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="checkIn"
                        className="block text-[0.68rem] font-semibold tracking-[0.18em] text-[#0E2A3A] uppercase"
                      >
                        Check-In Date *
                      </label>
                      <input
                        id="checkIn"
                        type="date"
                        min={today}
                        value={form.checkIn}
                        onChange={(e) => {
                          setForm((p) => ({ ...p, checkIn: e.target.value }));
                          if (errors.checkIn) setErrors((p) => ({ ...p, checkIn: undefined }));
                        }}
                        aria-invalid={Boolean(errors.checkIn)}
                        className={inputClass}
                      />
                      {errors.checkIn && (
                        <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                          {errors.checkIn}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="checkOut"
                        className="block text-[0.68rem] font-semibold tracking-[0.18em] text-[#0E2A3A] uppercase"
                      >
                        Check-Out Date *
                      </label>
                      <input
                        id="checkOut"
                        type="date"
                        min={form.checkIn || today}
                        value={form.checkOut}
                        onChange={(e) => {
                          setForm((p) => ({ ...p, checkOut: e.target.value }));
                          if (errors.checkOut) setErrors((p) => ({ ...p, checkOut: undefined }));
                        }}
                        aria-invalid={Boolean(errors.checkOut)}
                        className={inputClass}
                      />
                      {errors.checkOut && (
                        <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                          {errors.checkOut}
                        </p>
                      )}
                    </div>
                  </div>

                  {liveNights > 0 && (
                    <p className="border-l-2 border-[#3D6B66] pl-3 text-xs font-medium text-[#3D6B66]">
                      Selected stay: {liveNights} night{liveNights === 1 ? '' : 's'}
                    </p>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="adults"
                        className="block text-[0.68rem] font-semibold tracking-[0.18em] text-[#0E2A3A] uppercase"
                      >
                        Adults *
                      </label>
                      <input
                        id="adults"
                        type="number"
                        min={1}
                        max={20}
                        value={form.adults}
                        onChange={(e) => {
                          setForm((p) => ({ ...p, adults: Number(e.target.value) }));
                          if (errors.adults) setErrors((p) => ({ ...p, adults: undefined }));
                        }}
                        aria-invalid={Boolean(errors.adults)}
                        className={inputClass}
                      />
                      {errors.adults && (
                        <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                          {errors.adults}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="children"
                        className="block text-[0.68rem] font-semibold tracking-[0.18em] text-[#0E2A3A] uppercase"
                      >
                        Children
                      </label>
                      <input
                        id="children"
                        type="number"
                        min={0}
                        max={15}
                        value={form.children}
                        onChange={(e) => {
                          setForm((p) => ({ ...p, children: Number(e.target.value) }));
                          if (errors.children) setErrors((p) => ({ ...p, children: undefined }));
                        }}
                        aria-invalid={Boolean(errors.children)}
                        className={inputClass}
                      />
                      {errors.children && (
                        <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                          {errors.children}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="guestName"
                        className="block text-[0.68rem] font-semibold tracking-[0.18em] text-[#0E2A3A] uppercase"
                      >
                        Your Name *
                      </label>
                      <input
                        id="guestName"
                        type="text"
                        autoComplete="name"
                        placeholder="e.g. Karthik Sundaram"
                        value={form.guestName}
                        onChange={(e) => {
                          setForm((p) => ({ ...p, guestName: e.target.value }));
                          if (errors.guestName) setErrors((p) => ({ ...p, guestName: undefined }));
                        }}
                        aria-invalid={Boolean(errors.guestName)}
                        className={inputClass}
                      />
                      {errors.guestName && (
                        <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                          {errors.guestName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-[0.68rem] font-semibold tracking-[0.18em] text-[#0E2A3A] uppercase"
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+91 98765 43210"
                        value={form.phone}
                        onChange={(e) => {
                          setForm((p) => ({ ...p, phone: e.target.value }));
                          if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                        }}
                        aria-invalid={Boolean(errors.phone)}
                        className={inputClass}
                      />
                      {errors.phone && (
                        <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-[0.68rem] font-semibold tracking-[0.18em] text-[#0E2A3A] uppercase"
                    >
                      Additional Message (Optional)
                    </label>
                    <textarea
                      id="message"
                      rows={3}
                      placeholder="Arrival time, early check-in request, or questions about the unit..."
                      value={form.message}
                      onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                      className={inputClass}
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 bg-[#0E2A3A] px-7 py-4 text-[0.76rem] font-semibold tracking-[0.18em] text-[#FAF7F2] uppercase transition-colors hover:bg-[#193E52]"
                    >
                      <MessageCircle className="h-4 w-4 stroke-[1.6]" aria-hidden="true" />
                      <span>Prepare WhatsApp Enquiry</span>
                    </button>
                    <p className="mt-3 text-center text-[0.73rem] text-[#56636B]">
                      Submitting prepares a WhatsApp enquiry to {propertyConfig.contact.whatsappDisplay}.
                      No reservation or payment is processed automatically.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
