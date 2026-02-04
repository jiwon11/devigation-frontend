import { Suspense } from 'react';
import { PostDetail } from '@/components/post/post-detail';

interface PostDetailPageProps {
  params: { slug: string };
}

export default function PostDetailPage({ params }: PostDetailPageProps) {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <PostDetail slug={params.slug} />
    </Suspense>
  );
}
