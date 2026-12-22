import { FormEvent, useEffect, useState } from 'react';

import { acceptInvite, readInvite } from '../../../../../apis/admin';
import BrandLogo from '../../../../_commons/brand-logo';
import Loading from '../../../../_commons/loading';

const MIN_LENGTH = 10;

const inputClass =
  'w-full rounded-lg border border-sep-light bg-white px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/40 focus:border-brand-blue';

export interface SectionInviteProps {
  token: string;
  /** Called when the invite is used or given up. */
  onDone: () => void;
}

/** Where an invited staff member sets their own password. */
const SectionInvite = (props: SectionInviteProps) => {
  const { token, onDone } = props;

  const [person, setPerson] = useState<{ email: string; name: string } | null>(
    null
  );
  const [invalid, setInvalid] = useState('');
  const [password, setPassword] = useState('');
  const [repeat, setRepeat] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    readInvite(token)
      .then(setPerson)
      .catch((e) =>
        setInvalid(e instanceof Error ? e.message : 'This link does not work.')
      );
  }, [token]);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!person) return;
    if (password.length < MIN_LENGTH) {
      setError(`Use at least ${MIN_LENGTH} characters.`);
      return;
    }
    if (password !== repeat) {
      setError('The two passwords are different.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      await acceptInvite(token, person.email, password);
      onDone();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not save the password.');
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-hero flex flex-col justify-center items-center px-6">
      <div className="card-premium w-full max-w-[400px] p-8 gap-y-5 flex flex-col justify-start items-stretch">
        <div className="self-center">
          <BrandLogo height={64} />
        </div>
        {invalid ? (
          <>
            <p role="alert" className="text-base text-text-main text-center">
              {invalid}
            </p>
            <button type="button" className="btn-outline" onClick={onDone}>
              Go to sign in
            </button>
          </>
        ) : !person ? (
          <Loading />
        ) : (
          <form className="gap-y-5 flex flex-col" onSubmit={onSubmit}>
            <div className="gap-y-1 flex flex-col text-center">
              <h1 className="text-xl font-semibold text-text-main">
                Welcome, {person.name}
              </h1>
              <p className="text-sm text-text-muted">
                Choose a password for {person.email}
                <br />
                ตั้งรหัสผ่านของคุณ อย่างน้อย {MIN_LENGTH} ตัวอักษร
              </p>
            </div>
            <input type="hidden" autoComplete="username" value={person.email} />
            <label className="gap-y-1.5 flex flex-col">
              <span className="text-sm font-semibold text-text-muted">
                New password / รหัสผ่านใหม่
              </span>
              <input
                className={inputClass}
                type="password"
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </label>
            <label className="gap-y-1.5 flex flex-col">
              <span className="text-sm font-semibold text-text-muted">
                Repeat password / ยืนยันรหัสผ่าน
              </span>
              <input
                className={inputClass}
                type="password"
                autoComplete="new-password"
                value={repeat}
                onChange={(e) => setRepeat(e.target.value)}
                required
              />
            </label>
            {error && (
              <p role="alert" className="text-sm text-red-500">
                {error}
              </p>
            )}
            <button
              className="btn-caas disabled:opacity-60"
              type="submit"
              disabled={busy}
            >
              {busy ? 'Saving…' : 'Save and sign in'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default SectionInvite;
