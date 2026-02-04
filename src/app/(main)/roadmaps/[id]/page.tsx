import { Suspense } from 'react';
import { RoadmapViewer } from '@/components/roadmap/roadmap-viewer';

interface RoadmapDetailPageProps {
  params: { id: string };
}

export default function RoadmapDetailPage({ params }: RoadmapDetailPageProps) {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <RoadmapViewer id={params.id} />
    </Suspense>
  );
}
