'use client';

import { useQuery } from '@tanstack/react-query';
import { RoadmapCard } from './roadmap-card';
import { api } from '@/lib/api';

export function RoadmapList() {
  const { data, isLoading } = useQuery({
    queryKey: ['roadmaps'],
    queryFn: () => api.get('/roadmaps'),
  });

  if (isLoading) {
    return <div>Loading...</div>;
  }

  const roadmaps = data?.data || [];

  if (roadmaps.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">아직 로드맵이 없습니다.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {roadmaps.map((roadmap: any) => (
        <RoadmapCard key={roadmap.id} roadmap={roadmap} />
      ))}
    </div>
  );
}
