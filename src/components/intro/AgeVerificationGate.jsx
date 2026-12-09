import React, { useMemo, useState } from 'react';
import { AlertTriangle, ShieldAlert } from 'lucide-react';
import brandLogoImg from '../../assets/images/brand-logo.png';
import './AgeVerificationGate.css';

const MONTHS = [
  { value: '1', label: '1 - Jan' },
  { value: '2', label: '2 - Feb' },
  { value: '3', label: '3 - Mar' },
  { value: '4', label: '4 - Apr' },
  { value: '5', label: '5 - May' },
  { value: '6', label: '6 - Jun' },
  { value: '7', label: '7 - Jul' },
  { value: '8', label: '8 - Aug' },
  { value: '9', label: '9 - Sep' },
  { value: '10', label: '10 - Oct' },
  { value: '11', label: '11 - Nov' },
  { value: '12', label: '12 - Dec' }
];

export function AgeVerificationGate({ onVerified }) {
  const currentYear = useMemo(() => new Date().getFullYear(), []);
  const years = useMemo(() => {
    const list = [];
    for (let y = currentYear; y >= 1920; y -= 1) {
      list.push(String(y));
    }
    return list;
  }, [currentYear]);

  const days = useMemo(() => Array.from({ length: 31 }, (_, i) => String(i + 1)), []);

  const [day, setDay] = useState('');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [isUnderageBlocked, setIsUnderageBlocked] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!day || !month || !year) {
      setErrorMsg('Please select your Day, Month, and Year of birth to continue.');
      return;
    }

    const dNum = Number.parseInt(day, 10);
    const mNum = Number.parseInt(month, 10);
    const yNum = Number.parseInt(year, 10);

    const parsedDob = new Date(yNum, mNum - 1, dNum);
    if (
      parsedDob.getFullYear() !== yNum ||
      parsedDob.getMonth() !== mNum - 1 ||
      parsedDob.getDate() !== dNum
    ) {
      setErrorMsg('Please select a valid calendar date.');
      return;
    }

    const today = new Date();
    const minAdultCutoff = new Date(
      today.getFullYear() - 21,
      today.getMonth(),
      today.getDate()
    );

    if (parsedDob > minAdultCutoff) {
      setIsUnderageBlocked(true);
      return;
    }

    onVerified?.(rememberMe);
  };

  const handleUnderageClick = () => {
    setErrorMsg('');
    setIsUnderageBlocked(true);
  };

  return (
    <div
      className="fl-age-gate-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="fl-age-gate-title"
    >
      <div className="fl-age-gate-card">
        <div className="fl-age-gate-top-checkers" aria-hidden="true" />

        <div className="fl-age-gate-body">
          <div className="fl-age-gate-brand">
            <img
              src={brandLogoImg}
              alt="Flavor & Leaf Seal"
              className="fl-age-gate-logo"
            />
            <div className="fl-age-gate-brand-text">
              <span className="fl-age-gate-brand-name">FLAVOR &amp; LEAF</span>
              <span className="fl-age-gate-brand-sub">US EXPRESS TOBACCO STOREFRONT</span>
            </div>
          </div>

          {isUnderageBlocked ? (
            <div className="fl-age-gate-denied" role="alert">
              <div className="fl-age-gate-denied-icon" aria-hidden="true">
                <ShieldAlert size={34} />
              </div>
              <h1 id="fl-age-gate-title" className="fl-age-gate-title">
                Access Restricted
              </h1>
              <div className="fl-age-gate-divider" />
              <p className="fl-age-gate-copy">
                Sorry, you must be 21 years of age or older to enter or view this website.
                Access is strictly prohibited for individuals under the legal age of 21.
              </p>
              <button
                type="button"
                className="fl-age-btn fl-age-btn-secondary"
                onClick={() => {
                  setIsUnderageBlocked(false);
                  setErrorMsg('');
                }}
              >
                Re-check Date of Birth
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <h1 id="fl-age-gate-title" className="fl-age-gate-title">
                Age Verification
              </h1>
              <div className="fl-age-gate-divider" />

              <p className="fl-age-gate-copy">
                You must be 21 years of age or older to view this website. By entering this
                website, you agree that you are 21 years of age or older.
                <br />
                Falsifying your age for the purpose of purchasing products from this website
                is illegal and punishable by law.
              </p>

              <div className="fl-age-dob-grid">
                <div className="fl-age-field">
                  <label htmlFor="fl-age-day" className="fl-age-field-label">
                    Day
                  </label>
                  <select
                    id="fl-age-day"
                    value={day}
                    onChange={(e) => {
                      setDay(e.target.value);
                      setErrorMsg('');
                    }}
                    className="fl-age-select"
                  >
                    <option value="">Day</option>
                    {days.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="fl-age-field">
                  <label htmlFor="fl-age-month" className="fl-age-field-label">
                    Month
                  </label>
                  <select
                    id="fl-age-month"
                    value={month}
                    onChange={(e) => {
                      setMonth(e.target.value);
                      setErrorMsg('');
                    }}
                    className="fl-age-select"
                  >
                    <option value="">Month</option>
                    {MONTHS.map((m) => (
                      <option key={m.value} value={m.value}>
                        {m.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="fl-age-field">
                  <label htmlFor="fl-age-year" className="fl-age-field-label">
                    Year
                  </label>
                  <select
                    id="fl-age-year"
                    value={year}
                    onChange={(e) => {
                      setYear(e.target.value);
                      setErrorMsg('');
                    }}
                    className="fl-age-select"
                  >
                    <option value="">Year</option>
                    {years.map((y) => (
                      <option key={y} value={y}>
                        {y}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {errorMsg && (
                <p className="fl-age-error" role="alert">
                  <AlertTriangle size={14} />
                  <span>{errorMsg}</span>
                </p>
              )}

              <label className="fl-age-remember">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Remember Me</span>
              </label>

              <div className="fl-age-actions">
                <button type="submit" className="fl-age-btn fl-age-btn-primary">
                  ENTER
                </button>
                <button
                  type="button"
                  className="fl-age-btn fl-age-btn-secondary"
                  onClick={handleUnderageClick}
                >
                  UNDERAGE
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
