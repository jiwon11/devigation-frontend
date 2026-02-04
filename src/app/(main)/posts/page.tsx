import { Suspense } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PostList } from '@/components/post/post-list';
import { PostListSkeleton } from '@/components/post/post-list-skeleton';
import { Plus } from 'lucide-react';

export const metadata = {
  title: '게시글',
};

export default function PostsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">게시글</h1>
        <Link href="/posts/new">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            글쓰기
          </Button>
        </Link>
      </div>

      <Suspense fallback={<PostListSkeleton />}>
        <PostList />
      </Suspense>
    </div>
  );
}
