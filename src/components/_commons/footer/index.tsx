import { useMemo } from 'react';
import { Link } from 'react-router-dom';

import { l } from '../../../utils/localization-utils';
import { menuPath, paths } from '../../../config/routes';
import {
  RESOURCE_PAGES,
  SECTOR_PAGES,
  isDraftPage,
  siteMeta,
} from '../../../seo/pages';
import { ORGANIZATION } from '../../../seo/organization';
import { MenuItem } from '../../../models/menu';
import { useVmScreen } from '../../../stores/vm-screen';
import SafeArea from '../safe-area';
import BrandLogo, { BrandLogoTone } from '../brand-logo';
import Icon from '../icon';
import CookieConsent, { OPEN_EVENT } from '../cookie-consent';

const Footer = () => {
  const {
    locale = 'en',
    localizations = [],
    footerMenu,
    contacts,
  } = useVmScreen();

  const meta = siteMeta(locale);

  const footerMenuItems = useMemo((): MenuItem[] => {
    if (!footerMenu) return [];
    const { items } = footerMenu;
    return items ?? [];
  }, [footerMenu]);

  const socialContacts = useMemo(() => {
    if (!contacts) return [];
    const otherTypes = ['address', 'tel', 'email', 'maps'];
    return contacts.filter((c) => !otherTypes.includes(c.type));
  }, [contacts]);

  // Address, phone and email: the same details as the structured data.
  const businessContacts = (contacts ?? []).filter((c) =>
    ['address', 'tel', 'email'].includes(c.type)
  );

  return (
    <footer className="relative bg-navy pt-16 flex flex-col justify-start items-stretch">
      <SafeArea>
        <div className="flex flex-col justify-start items-stretch">
          <div className="pb-12 gap-x-10 gap-y-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1.2fr_1fr]">
            <div className="gap-y-5 flex flex-col items-start">
              <Link
                to={paths.home(locale)}
                aria-label="Infinity CoolMaster — Home"
              >
                <BrandLogo tone={BrandLogoTone.light} height={52} />
              </Link>
              <address className="max-w-[34ch] not-italic text-sm leading-relaxed text-white-a80">
                <strong className="block font-semibold text-white">
                  {locale === 'th'
                    ? ORGANIZATION.legalNameTh
                    : ORGANIZATION.legalName}
                </strong>
                {businessContacts.map((contact) =>
                  contact.url ? (
                    <a
                      key={contact.id}
                      className="block hover:text-white hover:underline"
                      href={contact.url}
                    >
                      {contact.text[locale]}
                    </a>
                  ) : (
                    <span key={contact.id} className="block">
                      {contact.text[locale]}
                    </span>
                  )
                )}
              </address>
              <div className="gap-x-3 flex flex-row">
                {socialContacts.map((contact) => (
                  <a
                    key={contact.id}
                    target="_blank"
                    href={contact.url ?? '/'}
                    rel="noreferrer"
                    aria-label={contact.text[locale]}
                    className="w-10 h-10 rounded-md bg-white-a10 hover:bg-white-a20 transition-colors flex justify-center items-center text-white"
                  >
                    <Icon name={contact.icon} size={18} />
                  </a>
                ))}
              </div>
            </div>
            {/* Sector and resource pages: internal links for visitors and crawlers. */}
            {[
              { title: meta.sectorsTitle, keys: SECTOR_PAGES },
              { title: meta.resourcesTitle, keys: RESOURCE_PAGES },
            ].map((group) => (
              <div key={group.title} className="gap-y-3 flex flex-col">
                <span className="font-semibold text-white">{group.title}</span>
                <ul className="gap-y-2 flex flex-col">
                  {group.keys
                    .filter((key) => !isDraftPage(key))
                    .map((key) => (
                      <li key={key}>
                        <Link
                          className="text-sm text-white-a80 hover:text-white hover:underline"
                          to={paths.page(locale, key)}
                        >
                          {meta.pages[key].label}
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
            <div className="gap-y-3 flex flex-col">
              <span className="font-semibold text-white">
                {ORGANIZATION.name}
              </span>
              <ul className="gap-y-2 flex flex-col">
                {footerMenuItems.map((menuItem) => (
                  <li key={menuItem.id}>
                    <Link
                      className="text-sm text-white-a80 hover:text-white hover:underline"
                      to={menuPath(locale, menuItem.url)}
                    >
                      {l(locale, localizations, menuItem.title)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="py-6 gap-y-3 flex flex-col justify-start items-start border-t border-t-white-a10">
            <span className="block max-w-[100ch] text-white-a70 text-xs leading-relaxed">
              {l(locale, localizations, 'general.disclaimer')}
            </span>
            <span className="block text-white-a70 text-xs lg:text-sm">
              {l(locale, localizations, 'general.copyrights')}
            </span>
            <span className="gap-x-5 flex flex-row items-center text-xs lg:text-sm">
              <Link
                className="text-white-a70 underline underline-offset-2 hover:text-white"
                to={paths.page(locale, 'privacy-policy')}
              >
                {meta.pages['privacy-policy'].label}
              </Link>
              <button
                type="button"
                className="text-white-a70 underline underline-offset-2 hover:text-white"
                onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
              >
                {meta.cookieSettings}
              </button>
            </span>
          </div>
        </div>
      </SafeArea>
      <CookieConsent locale={locale} />
    </footer>
  );
};

export default Footer;
