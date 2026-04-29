import type { SearchParams } from '@/types';
import SegmentWizard from '../../../modules/segment-engine/components/SegmentWizard';

const SegmentEngineAdd = async ({ searchParams }: { searchParams: Promise<SearchParams> }) => {
  const params = await searchParams;

  return <SegmentWizard query={params} />;
};

export default SegmentEngineAdd;
