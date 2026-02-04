'use client';

import { PostEditor } from '@/components/post/post-editor';

export default function NewPostPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">새 게시글 작성</h1>
      <PostEditor />
    </div>
  );
}
