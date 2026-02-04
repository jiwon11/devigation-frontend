import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star, GitFork, Eye } from 'lucide-react';

interface RoadmapCardProps {
  roadmap: {
    id: string;
    title: string;
    description?: string;
    category: string;
    starCount: number;
    forkCount: number;
    viewCount: number;
    user: {
      username: string;
      displayName?: string;
      avatarUrl?: string;
    };
  };
}

export function RoadmapCard({ roadmap }: RoadmapCardProps) {
  return (
    <Link href={`/roadmaps/${roadmap.id}`}>
      <Card className="h-full transition-shadow hover:shadow-md">
        <CardHeader>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-primary/10 px-2 py-1 text-xs font-medium text-primary">
              {roadmap.category}
            </span>
          </div>
          <CardTitle className="line-clamp-2">{roadmap.title}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="line-clamp-2 text-sm text-muted-foreground">
            {roadmap.description || '설명이 없습니다.'}
          </p>
        </CardContent>
        <CardFooter className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Avatar className="h-6 w-6">
              <AvatarImage src={roadmap.user.avatarUrl} />
              <AvatarFallback>
                {(roadmap.user.displayName || roadmap.user.username).charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <span className="text-sm text-muted-foreground">{roadmap.user.username}</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Star className="h-4 w-4" /> {roadmap.starCount}
            </span>
            <span className="flex items-center gap-1">
              <GitFork className="h-4 w-4" /> {roadmap.forkCount}
            </span>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
