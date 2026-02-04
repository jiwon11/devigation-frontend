'use client';

import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import ReactFlow, { Background, Controls, MiniMap } from 'reactflow';
import 'reactflow/dist/style.css';

interface RoadmapViewerProps {
  id: string;
}

export function RoadmapViewer({ id }: RoadmapViewerProps) {
  const { data: roadmap, isLoading } = useQuery({
    queryKey: ['roadmap', id],
    queryFn: () => api.get(`/roadmaps/${id}`),
  });

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!roadmap) {
    return <div>로드맵을 찾을 수 없습니다.</div>;
  }

  const nodes = typeof roadmap.nodes === 'string' ? JSON.parse(roadmap.nodes) : roadmap.nodes;
  const edges = typeof roadmap.edges === 'string' ? JSON.parse(roadmap.edges) : roadmap.edges;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">{roadmap.title}</h1>
        <p className="text-muted-foreground">{roadmap.description}</p>
      </div>

      <div className="h-[600px] rounded-lg border">
        <ReactFlow nodes={nodes} edges={edges} fitView>
          <Background />
          <Controls />
          <MiniMap />
        </ReactFlow>
      </div>
    </div>
  );
}
