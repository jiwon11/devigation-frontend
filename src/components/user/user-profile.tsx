'use client';

import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { ProfileCard } from './profile-card';

interface UserProfileProps {
  username: string;
}

export function UserProfile({ username }: UserProfileProps) {
  const { data: user, isLoading } = useQuery({
    queryKey: ['user', username],
    queryFn: () => api.get(`/users/${username}`),
  });

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return <div>사용자를 찾을 수 없습니다.</div>;
  }

  return (
    <div className="space-y-6">
      <ProfileCard user={user} />
    </div>
  );
}
