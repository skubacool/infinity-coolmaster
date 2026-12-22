import { ReactNode } from 'react';

import { PageBody } from '../../../../content/types';
import SafeArea from '../../../_commons/safe-area';
import Icon from '../../../_commons/icon';

export interface PageBodyViewProps {
  body: PageBody;
  faqTitle: string;
  /** Shown beside the text on wide screens, and below it on small ones. */
  aside?: ReactNode;
}

/**
 * Long-form page content. FAQ answers are plain HTML inside <details>, so
 * crawlers read them without any click (they match the FAQPage JSON-LD).
 */
const PageBodyView = (props: PageBodyViewProps) => {
  const { body, faqTitle, aside } = props;

  return (
    <section className="py-12 lg:py-16 flex flex-col justify-start items-stretch">
      <SafeArea>
        <div className="gap-x-12 gap-y-12 flex flex-col xl:flex-row justify-between items-start">
          <div className="w-full max-w-[880px] min-w-0 gap-y-12 flex flex-col justify-start items-stretch">
            {body.sections.map((section) => (
              <div key={section.heading} className="gap-y-4 flex flex-col">
                <h2 className="text-2xl lg:text-[1.75rem] font-semibold text-text-main">
                  {section.heading}
                </h2>
                {section.paragraphs?.map((text) => (
                  <p
                    key={text}
                    className="text-base lg:text-lg leading-relaxed text-text-muted"
                  >
                    {text}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="gap-y-3 flex flex-col">
                    {section.bullets.map((item) => (
                      <li
                        key={item}
                        className="gap-x-3 flex flex-row items-start text-base lg:text-lg text-text-muted"
                      >
                        <span className="mt-1 flex-shrink-0 text-brand-green-ink">
                          <Icon name="check" size={18} />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {section.table && (
                  <div className="rounded-lg border border-sep-light overflow-hidden">
                    <table className="block sm:table w-full text-left text-base sm:text-sm lg:text-base">
                      <thead className="hidden sm:table-header-group bg-bg-soft">
                        <tr>
                          {section.table.headers.map((header, index) => (
                            <th
                              key={index}
                              scope="col"
                              className="px-4 py-3 font-semibold text-text-main"
                            >
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="block sm:table-row-group">
                        {section.table.rows.map((row) => (
                          <tr
                            key={row[0]}
                            className="block sm:table-row border-t border-sep-light first:border-t-0 sm:first:border-t py-3 sm:py-0"
                          >
                            {row.map((cell, index) =>
                              index === 0 ? (
                                <th
                                  key={index}
                                  scope="row"
                                  className="block sm:table-cell px-4 py-1 sm:py-3 font-semibold sm:font-medium text-text-main"
                                >
                                  {cell}
                                </th>
                              ) : (
                                <td
                                  key={index}
                                  className="block sm:table-cell px-4 py-1 sm:py-3 text-text-muted"
                                >
                                  <span className="sm:hidden block text-sm text-title-light">
                                    {section.table?.headers[index]}
                                  </span>
                                  {cell}
                                </td>
                              )
                            )}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {section.source && (
                  <p className="text-sm text-text-muted">
                    <a
                      className="underline underline-offset-2 hover:text-brand-green-ink break-words"
                      href={section.source.url}
                      target="_blank"
                      rel="noopener"
                    >
                      {section.source.label} ↗
                    </a>
                  </p>
                )}
              </div>
            ))}

            {body.terms && body.terms.length > 0 && (
              <dl className="gap-y-6 flex flex-col">
                {body.terms.map((entry) => (
                  <div
                    key={entry.id}
                    id={entry.id}
                    className="scroll-mt-24 border-b border-sep-pale pb-6"
                  >
                    <dt className="text-lg lg:text-xl font-semibold text-text-main">
                      <a
                        className="hover:text-brand-blue-ink"
                        href={`#${entry.id}`}
                      >
                        {entry.term}
                      </a>
                    </dt>
                    <dd className="mt-2 text-base lg:text-lg leading-relaxed text-text-muted">
                      {entry.definition}
                    </dd>
                  </div>
                ))}
              </dl>
            )}

            {body.faqs && body.faqs.length > 0 && (
              <div className="gap-y-4 flex flex-col">
                <h2 className="text-2xl lg:text-[1.75rem] font-semibold text-text-main">
                  {faqTitle}
                </h2>
                <div className="border-t border-sep-smoke flex flex-col">
                  {body.faqs.map((faq) => (
                    <details
                      key={faq.question}
                      className="group border-b border-sep-smoke"
                    >
                      <summary className="cursor-pointer select-none list-none py-5 gap-x-4 flex flex-row items-center">
                        <h3 className="flex-1 text-base lg:text-lg font-semibold text-text-main">
                          {faq.question}
                        </h3>
                        <span className="flex-shrink-0 text-brand-blue-ink transition-transform duration-200 group-open:rotate-180">
                          <Icon name="chevron-down" size={18} />
                        </span>
                      </summary>
                      <p className="pb-6 leading-relaxed text-text-muted">
                        {faq.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </div>
            )}
          </div>
          {aside && (
            <div className="w-full max-w-[880px] xl:w-[360px] xl:flex-shrink-0 xl:sticky xl:top-28">
              {aside}
            </div>
          )}
        </div>
      </SafeArea>
    </section>
  );
};

export default PageBodyView;
