import CampaignWizard from '@/modules/campaign-engine/components/CampaignWizard';

const CampaignEngineEdit = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  return <CampaignWizard id={id} />;
};

export default CampaignEngineEdit;
