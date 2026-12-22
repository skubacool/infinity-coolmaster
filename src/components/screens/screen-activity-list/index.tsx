import { PropsWithChildren, ReactElement, useEffect } from 'react';

import { l } from '../../../utils/localization-utils';
import { siteMeta } from '../../../seo/pages';
import { useVmScreen } from '../../../stores/vm-screen';
import { useVmScreenActivityList } from '../../../stores/vm-screen-activity-list';
import LayoutStandard from '../../layouts/layout-standard';
import PageHead from '../../_commons/page-head';
import SafeArea from '../../_commons/safe-area';
import ActivityGrid from '../../_commons/activity-grid';
import HlActivityBox from '../../_commons/hl-activity-box';
import Loading from '../../_commons/loading';

const ScreenActivityList = (props: PropsWithChildren): ReactElement => {
  const { locale = 'en', localizations = [] } = useVmScreen();

  const vmScreenActivityList = useVmScreenActivityList();
  const { loading, headActivity, otherActivities } = vmScreenActivityList;
  useEffect(() => {
    if (!vmScreenActivityList.bind) return;
    vmScreenActivityList.bind();
  }, [vmScreenActivityList]);

  return (
    <LayoutStandard>
      <PageHead
        locale={locale}
        label={siteMeta(locale).insights.label}
        title={l(locale, localizations, 'activity-list.title-activities')}
        intro={l(locale, localizations, 'activity-list.excerpt-activities')}
      />
      {!loading ? (
        <div className="py-12 lg:py-16 flex flex-col justify-start items-stretch">
          <SafeArea>
            <div className="gap-y-16 flex flex-col justify-start items-stretch">
              {headActivity && (
                <div className="flex flex-col justify-start items-stretch">
                  <HlActivityBox locale={locale} activity={headActivity} />
                </div>
              )}
              {otherActivities && (
                <ActivityGrid locale={locale} activities={otherActivities} />
              )}
            </div>
          </SafeArea>
        </div>
      ) : (
        <Loading />
      )}
    </LayoutStandard>
  );
};

export default ScreenActivityList;
