import { FormEvent, useCallback, useEffect, useState } from 'react';
import dayjs from 'dayjs';

import {
  ActivityEntry,
  inviteStaff,
  listStaff,
  removeStaff,
  renewInvite,
  StaffAccess,
  StaffMember,
  updateStaff,
} from '../../../../../apis/admin';
import { listCollections } from '../../../../../config/cms-schema';
import Loading from '../../../../_commons/loading';

const inputClass =
  'w-full rounded-lg border border-sep-light bg-white px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/40 focus:border-brand-blue';

const ACCESS: { value: StaffAccess; label: string }[] = [
  { value: 'projects', label: 'Rayong Project and Case Studies only' },
  { value: 'content', label: 'All website content' },
];

const NEW_PERSON = {
  name: '',
  email: '',
  access: 'projects' as StaffAccess,
  canLeads: false,
};

const COLLECTION_LABELS: Record<string, string> = {
  localization: 'Site Text',
  localizations: 'Site Text',
  media: 'Banners & Images',
  ...Object.fromEntries(listCollections.map((c) => [c.collection, c.label])),
};

/** "first_project / first_project-1" -> "Rayong Project". */
const describe = (entry: ActivityEntry): string => {
  const [collection, key] = entry.detail.split(' / ');
  const label = COLLECTION_LABELS[collection.split(' (')[0]];
  if (!label) return entry.detail;
  const single = listCollections.find(
    (c) => c.collection === collection
  )?.single;
  return key && !single ? `${label} (${key})` : label;
};

const status = (person: StaffMember): string => {
  if (!person.active) return 'Blocked';
  if (person.joined) {
    return person.last_login_at
      ? `Last signed in ${dayjs(person.last_login_at).format('D MMM YYYY HH:mm')}`
      : 'Active';
  }
  return (person.invite_expires ?? 0) > Date.now()
    ? `Invited, link valid until ${dayjs(person.invite_expires).format('D MMM')}`
    : 'Link expired';
};

/** Owner only: who can sign in, what they can edit, and what they changed. */
const SectionStaff = () => {
  const [staff, setStaff] = useState<StaffMember[] | null>(null);
  const [log, setLog] = useState<ActivityEntry[]>([]);
  const [person, setPerson] = useState(NEW_PERSON);
  const [link, setLink] = useState<{ name: string; url: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    const result = await listStaff();
    setStaff(result.staff);
    setLog(result.log);
  }, []);

  useEffect(() => {
    load().catch((e) => {
      setError(e instanceof Error ? e.message : 'Failed to load');
      setStaff([]);
    });
  }, [load]);

  const run = async (task: () => Promise<void>) => {
    setBusy(true);
    setError('');
    try {
      await task();
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'That did not work');
    } finally {
      setBusy(false);
    }
  };

  const showLink = (name: string, token: string) => {
    setCopied(false);
    setLink({ name, url: `${window.location.origin}/admin/#invite=${token}` });
  };

  const onInvite = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    run(async () => {
      const { token } = await inviteStaff(person);
      showLink(person.name, token);
      setPerson(NEW_PERSON);
    });
  };

  const onCopy = async () => {
    if (!link) return;
    try {
      await navigator.clipboard.writeText(link.url);
      setCopied(true);
    } catch {
      setError('Could not copy. Select the link and copy it by hand.');
    }
  };

  if (!staff) return <Loading />;
  return (
    <div className="gap-y-6 flex flex-col justify-start items-stretch">
      <div className="gap-y-1 flex flex-col">
        <h2 className="text-lg font-semibold text-text-main">Team</h2>
        <p className="text-sm text-text-muted">
          Give each person their own login. They choose their own password, and
          you can block them at any time.
        </p>
      </div>
      {error && (
        <p role="alert" className="text-sm font-medium text-red-500">
          {error}
        </p>
      )}

      {link && (
        <div className="card-premium p-5 gap-y-3 flex flex-col border-brand-green-ink">
          <p className="text-sm font-semibold text-text-main">
            Send this link to {link.name}
          </p>
          <p className="text-sm text-text-muted">
            It works once, for 7 days. Send it privately: whoever opens it first
            sets the password. It is not shown again.
          </p>
          <div className="gap-2 flex flex-col sm:flex-row">
            <input
              className={inputClass}
              readOnly
              aria-label="Invite link"
              value={link.url}
              onFocus={(e) => e.target.select()}
            />
            <button
              type="button"
              className="btn-caas !py-2.5 !px-6 !text-sm flex-shrink-0"
              onClick={onCopy}
            >
              {copied ? 'Copied' : 'Copy link'}
            </button>
          </div>
        </div>
      )}

      <form
        className="card-premium p-5 lg:p-6 gap-4 grid grid-cols-1 lg:grid-cols-2"
        onSubmit={onInvite}
      >
        <h3 className="lg:col-span-2 text-base font-semibold text-text-main">
          Invite someone
        </h3>
        <label className="gap-y-1.5 flex flex-col">
          <span className="text-sm font-semibold text-text-muted">Name</span>
          <input
            className={inputClass}
            value={person.name}
            maxLength={100}
            onChange={(e) => setPerson({ ...person, name: e.target.value })}
            required
          />
        </label>
        <label className="gap-y-1.5 flex flex-col">
          <span className="text-sm font-semibold text-text-muted">Email</span>
          <input
            className={inputClass}
            type="email"
            value={person.email}
            onChange={(e) => setPerson({ ...person, email: e.target.value })}
            required
          />
        </label>
        <label className="gap-y-1.5 flex flex-col">
          <span className="text-sm font-semibold text-text-muted">
            Can edit
          </span>
          <select
            className={inputClass}
            value={person.access}
            onChange={(e) =>
              setPerson({ ...person, access: e.target.value as StaffAccess })
            }
          >
            {ACCESS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
        <label className="gap-x-2.5 flex flex-row items-center lg:pt-6 text-sm text-text-main">
          <input
            type="checkbox"
            className="w-4 h-4"
            checked={person.canLeads}
            onChange={(e) =>
              setPerson({ ...person, canLeads: e.target.checked })
            }
          />
          Can see customer leads
        </label>
        <button
          type="submit"
          className="btn-caas !py-2.5 !px-6 !text-sm justify-self-start disabled:opacity-50"
          disabled={busy}
        >
          Create invite link
        </button>
      </form>

      {staff.length > 0 && (
        <ul className="gap-y-2 flex flex-col">
          {staff.map((member) => (
            <li
              key={member.id}
              className="card-premium p-4 lg:px-5 gap-y-3 flex flex-col"
            >
              <div>
                <p className="text-base font-semibold text-text-main">
                  {member.name}
                </p>
                <p className="text-sm text-text-muted break-words">
                  {member.email} · {status(member)}
                </p>
              </div>
              <div className="gap-x-5 gap-y-3 flex flex-row flex-wrap items-center text-sm">
                <select
                  className="rounded-lg border border-sep-light bg-white px-2 py-1.5"
                  aria-label={`What ${member.name} can edit`}
                  value={member.access}
                  disabled={busy}
                  onChange={(e) =>
                    run(() =>
                      updateStaff(member.id, {
                        access: e.target.value as StaffAccess,
                      })
                    )
                  }
                >
                  {ACCESS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <label className="gap-x-2 flex flex-row items-center">
                  <input
                    type="checkbox"
                    className="w-4 h-4"
                    checked={member.can_leads === 1}
                    disabled={busy}
                    onChange={(e) =>
                      run(() =>
                        updateStaff(member.id, { canLeads: e.target.checked })
                      )
                    }
                  />
                  Leads
                </label>
                <span className="hidden lg:block flex-1" />
                {member.active === 1 && (
                  <button
                    type="button"
                    className="font-semibold text-brand-blue-ink"
                    disabled={busy}
                    onClick={() => {
                      if (
                        member.joined &&
                        !window.confirm(
                          `Make a new link for ${member.name}? Their current password stops working.`
                        )
                      )
                        return;
                      run(async () => {
                        const { token } = await renewInvite(member.id);
                        showLink(member.name, token);
                      });
                    }}
                  >
                    {member.joined ? 'Reset password' : 'New link'}
                  </button>
                )}
                <button
                  type="button"
                  className="font-semibold text-text-muted"
                  disabled={busy}
                  onClick={() =>
                    run(() =>
                      updateStaff(member.id, { active: !member.active })
                    )
                  }
                >
                  {member.active ? 'Block' : 'Unblock'}
                </button>
                <button
                  type="button"
                  className="text-red-500"
                  disabled={busy}
                  onClick={() => {
                    if (
                      window.confirm(
                        `Remove ${member.name}? Their login is deleted. What they changed on the website stays.`
                      )
                    )
                      run(() => removeStaff(member.id));
                  }}
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="gap-y-2 flex flex-col">
        <h3 className="text-base font-semibold text-text-main">
          Recent changes
        </h3>
        {log.length === 0 ? (
          <p className="text-sm text-text-muted">Nothing yet.</p>
        ) : (
          <ul className="card-premium px-5 py-2 flex flex-col">
            {log.map((entry) => (
              <li
                key={entry.id}
                className="py-2 gap-x-4 flex flex-col sm:flex-row border-t border-sep-pale first:border-t-0 text-sm"
              >
                <span className="sm:w-36 flex-shrink-0 text-text-muted">
                  {dayjs(entry.at).format('D MMM YYYY HH:mm')}
                </span>
                <span className="min-w-0 break-words text-text-main">
                  <span className="font-medium">{entry.email}</span>{' '}
                  {entry.action} {entry.detail && describe(entry)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default SectionStaff;
