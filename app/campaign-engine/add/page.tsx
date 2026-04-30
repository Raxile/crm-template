import type { SearchParams } from '@/types';
import CampaignWizard from '@/modules/campaign-engine/components/CampaignWizard';

const CampaignWizardPage = async ({ searchParams }: { searchParams: Promise<SearchParams> }) => {
  const params = await searchParams;
  return <CampaignWizard query={params} />;
};

export default CampaignWizardPage;
