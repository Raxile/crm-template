import SegmentDetail from '@/modules/segment-engine/components/SegmentDetail';

const SegmentDetailPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  return <SegmentDetail id={id} />;
};

export default SegmentDetailPage;
