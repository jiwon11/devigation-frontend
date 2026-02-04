import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <main className="flex flex-1 flex-col items-center justify-center px-4 text-center">
        <h1 className="mb-4 text-5xl font-bold tracking-tight md:text-6xl">
          <span className="text-primary">Devigation</span>
        </h1>
        <p className="mb-8 max-w-2xl text-xl text-muted-foreground">
          개발자를 위한 로드맵 플랫폼
          <br />
          체계적인 학습 경로를 설계하고, 커뮤니티와 함께 성장하세요
        </p>
        <div className="flex gap-4">
          <Link href="/roadmaps">
            <Button size="lg">로드맵 탐색</Button>
          </Link>
          <Link href="/login">
            <Button variant="outline" size="lg">
              시작하기
            </Button>
          </Link>
        </div>
      </main>

      {/* Features Section */}
      <section className="bg-muted/50 py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center text-3xl font-bold">주요 기능</h2>
          <div className="grid gap-8 md:grid-cols-3">
            <FeatureCard
              title="학습 로드맵"
              description="내 목표에 맞는 커스텀 학습 경로를 설계하고, 다른 개발자의 로드맵을 Fork하여 활용하세요."
            />
            <FeatureCard
              title="기술 게시글"
              description="학습 내용을 마크다운으로 정리하고, 로드맵 노드에 연결하여 공유하세요."
            />
            <FeatureCard
              title="커뮤니티"
              description="다른 개발자들과 토론하고, 피드백을 주고받으며 함께 성장하세요."
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-lg border bg-card p-6 shadow-sm">
      <h3 className="mb-2 text-xl font-semibold">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
}
