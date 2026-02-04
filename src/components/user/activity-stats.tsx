'use client';

import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { api } from '@/lib/api';

interface ActivityStatsProps {
  userId: string;
}

export function ActivityStats({ userId }: ActivityStatsProps) {
  const { data: stats } = useQuery({
    queryKey: ['activity-stats', userId],
    queryFn: () => api.get('/activities/stats'),
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>활동 통계</CardTitle>
      </CardHeader>
      <CardContent>
        {stats ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">총 점수</span>
              <span className="text-2xl font-bold">{stats.totalScore}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">레벨</span>
              <span className="text-2xl font-bold">Lv.{stats.level}</span>
            </div>
            <div className="space-y-2">
              {stats.breakdown?.map((item: any) => (
                <div key={item.type} className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{item.type}</span>
                  <span>{item.count}회 ({item.score}점)</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <p className="text-muted-foreground">활동 내역이 없습니다.</p>
        )}
      </CardContent>
    </Card>
  );
}
