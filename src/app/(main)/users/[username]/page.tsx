import { Suspense } from 'react';
import { UserProfile } from '@/components/user/user-profile';

interface UserProfilePageProps {
  params: { username: string };
}

export default function UserProfilePage({ params }: UserProfilePageProps) {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <UserProfile username={params.username} />
    </Suspense>
  );
}
