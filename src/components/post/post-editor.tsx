'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export function PostEditor() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState('');
  const [isPreview, setIsPreview] = useState(false);

  const handleSave = (publish: boolean) => {
    const postData = {
      title,
      content,
      tags: tags.split(',').map((t) => t.trim()).filter(Boolean),
      isPublished: publish,
    };
    console.log('Saving post:', postData);
    // TODO: API call to save post
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="title">제목</Label>
        <Input
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="게시글 제목을 입력하세요"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="tags">태그 (쉼표로 구분)</Label>
        <Input
          id="tags"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          placeholder="React, TypeScript, NestJS"
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label>내용</Label>
          <Button variant="ghost" size="sm" onClick={() => setIsPreview(!isPreview)}>
            {isPreview ? '편집' : '미리보기'}
          </Button>
        </div>
        {isPreview ? (
          <div className="min-h-[400px] rounded-lg border p-4 prose prose-neutral dark:prose-invert max-w-none">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
          </div>
        ) : (
          <Textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="마크다운으로 작성하세요..."
            className="min-h-[400px] font-mono"
          />
        )}
      </div>

      <div className="flex gap-2">
        <Button variant="outline" onClick={() => handleSave(false)}>
          임시저장
        </Button>
        <Button onClick={() => handleSave(true)}>발행</Button>
      </div>
    </div>
  );
}
