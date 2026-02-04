import { Suspense } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { RoadmapList } from '@/components/roadmap/roadmap-list';
import { RoadmapListSkeleton } from '@/components/roadmap/roadmap-list-skeleton';
import { Plus } from 'lucide-react';

export const metadata = {
  title: '로드맵',
};

export default function RoadmapsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">로드맵</h1>
        <Link href="/roadmaps/new">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            새 로드맵
          </Button>
        </Link>
      </div>

      <Suspense fallback={<RoadmapListSkeleton />}>
        <RoadmapList />
      </Suspense>
    </div>
  );
}
