'use client';

import { useQuery } from '@tanstack/react-query';
import { PostCard } from './post-card';
import { api } from '@/lib/api';

export function PostList() {
  const { data, isLoading } = useQuery({
    queryKey: ['posts'],
    queryFn: () => api.get('/posts'),
  });

  if (isLoading) {
    return <div>Loading...</div>;
  }

  const posts = data?.data || [];

  if (posts.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">아직 게시글이 없습니다.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {posts.map((post: any) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
