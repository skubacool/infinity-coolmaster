import { l } from '../../../../../utils/localization-utils';
import { useVmScreen } from '../../../../../stores/vm-screen';
import { useVmScreenFront } from '../../../../../stores/vm-screen-front';
import SafeArea from '../../../../_commons/safe-area';
import ActivityGrid from '../../../../_commons/activity-grid';

const SectionActivities = () => {
  const { locale = 'en', localizations = [] } = useVmScreen();
  const { activities = [] } = useVmScreenFront();

  return (
    <section className="py-14 lg:py-24 bg-bg-base flex flex-col justify-start items-stretch">
      <SafeArea>
        <div className="gap-y-8 lg:gap-y-10 flex flex-col justify-start items-stretch">
          <h2 className="section-title">
            {l(locale, localizations, 'front.title-activities')}
          </h2>
          <ActivityGrid locale={locale} activities={activities} />
        </div>
      </SafeArea>
    </section>
  );
};

export default SectionActivities;
