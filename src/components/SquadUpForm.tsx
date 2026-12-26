import React, { useId, useState } from 'react';
import { ArrowUpRight, Check, Copy, Flame } from 'lucide-react';
import { inquiryTypes, site } from '../data/raveoley';
import { RaveoleyMark } from './BrandMark';
import { FlameButton } from './FlameButton';

interface SquadUpFormProps {
  inactive?: boolean;
  compact?: boolean;
}

interface FormValues {
  handle: string;
  contactId: string;
  inquiryType: string;
  message: string;
}

interface FormErrors {
  handle?: string;
  contactId?: string;
  message?: string;
}

const initialValues: FormValues = {
  handle: '',
  contactId: '',
  inquiryType: inquiryTypes[0],
  message: '',
};

export function SquadUpForm({ inactive = false, compact = false }: SquadUpFormProps) {
  const formId = useId();
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent'>('idle');
  const [copied, setCopied] = useState(false);

  const validate = (v: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (v.handle.trim().length < 2) {
      next.handle = 'Enter your player handle or tag.';
    }
    if (v.contactId.trim().length < 3) {
      next.contactId = 'Include your Discord handle or Embark ID.';
    }
    if (v.message.trim().length < 10) {
      next.message = 'Add at least 10 characters with lobby details or your note.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus('submitting');
    window.setTimeout(() => {
      setStatus('sent');
    }, 220);
  };

  const formattedCard = [
    `RAVEOLEY SQUAD BRIEF`,
    `Player: ${values.handle.trim()}`,
    `ID: ${values.contactId.trim()}`,
    `Type: ${values.inquiryType}`,
    `Note: ${values.message.trim()}`,
  ].join('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedCard);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const resetForm = () => {
    setValues(initialValues);
    setErrors({});
    setStatus('idle');
    setCopied(false);
  };

  return (
    <div className={`intake-shell ${compact ? 'intake-shell--compact' : ''}`}>
      <div className="intake-intro">
        <p className="eyebrow">SQUAD UP &amp; CHALLENGES</p>
        <h2>Drop into the fire.</h2>
        <p className="intake-sub">
          Want to run Heavy cashout stacks, challenge a 1v1 lobby, or co-stream? Send your squad brief or jump straight to Medal.
        </p>

        <div className="intake-direct">
          <FlameButton
            href={site.clipsUrl}
            target="_blank"
            rel="noreferrer"
            variant="smoke"
            tabIndex={inactive ? -1 : 0}
          >
            <RaveoleyMark variant="mono" size={16} />
            <span>Watch Raveoley on Medal</span>
            <ArrowUpRight size={16} className="btn-arrow" />
          </FlameButton>
        </div>
      </div>

      <div className="intake-panel">
        {status === 'sent' ? (
          <div className="intake-success" role="status" aria-live="polite">
            <div className="intake-success-badge">
              <Flame size={18} />
              <span>SQUAD BRIEF READY</span>
            </div>
            <h3>Locked in, {values.handle.trim()}.</h3>
            <p>
              Your squad card is formatted and ready to drop into Medal DMs or Discord.
            </p>
            <pre className="intake-preview">{formattedCard}</pre>
            <div className="intake-success-actions">
              <FlameButton
                type="button"
                variant="ember"
                onClick={handleCopy}
                tabIndex={inactive ? -1 : 0}
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                <span>{copied ? 'Copied brief' : 'Copy squad brief'}</span>
              </FlameButton>
              <FlameButton
                href={site.clipsUrl}
                target="_blank"
                rel="noreferrer"
                variant="smoke"
                tabIndex={inactive ? -1 : 0}
              >
                <span>Open Medal.tv</span>
                <ArrowUpRight size={15} className="btn-arrow" />
              </FlameButton>
              <button
                type="button"
                className="text-action"
                onClick={resetForm}
                tabIndex={inactive ? -1 : 0}
              >
                Edit details
              </button>
            </div>
          </div>
        ) : (
          <form className="intake-form" onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <div className="field">
                <label htmlFor={`${formId}-handle`}>Player handle</label>
                <input
                  id={`${formId}-handle`}
                  name="handle"
                  type="text"
                  placeholder="e.g. CashoutKing"
                  value={values.handle}
                  onChange={(e) => {
                    setValues({ ...values, handle: e.target.value });
                    if (errors.handle) setErrors({ ...errors, handle: undefined });
                  }}
                  aria-invalid={Boolean(errors.handle)}
                  aria-describedby={errors.handle ? `${formId}-handle-err` : undefined}
                  tabIndex={inactive ? -1 : 0}
                  required
                />
                {errors.handle && (
                  <span id={`${formId}-handle-err`} className="field-error" role="alert">
                    {errors.handle}
                  </span>
                )}
              </div>

              <div className="field">
                <label htmlFor={`${formId}-contact`}>Discord or Embark ID</label>
                <input
                  id={`${formId}-contact`}
                  name="contactId"
                  type="text"
                  placeholder="e.g. player#1234"
                  value={values.contactId}
                  onChange={(e) => {
                    setValues({ ...values, contactId: e.target.value });
                    if (errors.contactId) setErrors({ ...errors, contactId: undefined });
                  }}
                  aria-invalid={Boolean(errors.contactId)}
                  aria-describedby={errors.contactId ? `${formId}-contact-err` : undefined}
                  tabIndex={inactive ? -1 : 0}
                  required
                />
                {errors.contactId && (
                  <span id={`${formId}-contact-err`} className="field-error" role="alert">
                    {errors.contactId}
                  </span>
                )}
              </div>
            </div>

            <div className="field">
              <label htmlFor={`${formId}-type`}>Session type</label>
              <select
                id={`${formId}-type`}
                name="inquiryType"
                value={values.inquiryType}
                onChange={(e) => setValues({ ...values, inquiryType: e.target.value })}
                tabIndex={inactive ? -1 : 0}
              >
                {inquiryTypes.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor={`${formId}-message`}>Lobby plan or note</label>
              <textarea
                id={`${formId}-message`}
                name="message"
                rows={compact ? 3 : 4}
                placeholder="Preferred mode, region, schedule, or clip link..."
                value={values.message}
                onChange={(e) => {
                  setValues({ ...values, message: e.target.value });
                  if (errors.message) setErrors({ ...errors, message: undefined });
                }}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? `${formId}-message-err` : undefined}
                tabIndex={inactive ? -1 : 0}
                required
              />
              {errors.message && (
                <span id={`${formId}-message-err`} className="field-error" role="alert">
                  {errors.message}
                </span>
              )}
            </div>

            <div className="form-actions">
              <FlameButton
                type="submit"
                variant="ember"
                disabled={status === 'submitting' || inactive}
                tabIndex={inactive ? -1 : 0}
              >
                <span>{status === 'submitting' ? 'Preparing brief...' : 'Build squad brief'}</span>
                <ArrowUpRight size={16} className="btn-arrow" />
              </FlameButton>
              <span className="mono-note">Zero spam — generates a ready-to-paste squad card.</span>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
