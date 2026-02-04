'use client';

import { ProfileCard } from '@/components/user/profile-card';
import { ActivityStats } from '@/components/user/activity-stats';
import { useAuthStore } from '@/stores/auth-store';

export default function ProfilePage() {
  const user = useAuthStore((state) => state.user);

  if (!user) {
    return <div>로그인이 필요합니다.</div>;
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">프로필</h1>
      <div className="grid gap-6 md:grid-cols-2">
        <ProfileCard user={user} />
        <ActivityStats userId={user.id} />
      </div>
    </div>
  );
}
