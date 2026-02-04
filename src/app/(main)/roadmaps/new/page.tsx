'use client';

import { RoadmapEditor } from '@/components/roadmap/roadmap-editor';

export default function NewRoadmapPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">새 로드맵 만들기</h1>
      <RoadmapEditor />
    </div>
  );
}
