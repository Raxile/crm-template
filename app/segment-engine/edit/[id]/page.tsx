import SegmentWizard from '../../../../modules/segment-engine/components/SegmentWizard';

const SegmentEngineEdit = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  return <SegmentWizard id={id} />;
};

export default SegmentEngineEdit;
