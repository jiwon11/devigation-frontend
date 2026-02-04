import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Settings } from 'lucide-react';

interface ProfileCardProps {
  user: {
    id: string;
    username: string;
    displayName?: string;
    email: string;
    avatarUrl?: string;
    bio?: string;
  };
}

export function ProfileCard({ user }: ProfileCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src={user.avatarUrl} />
            <AvatarFallback className="text-2xl">
              {(user.displayName || user.username).charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div>
            <h2 className="text-xl font-bold">{user.displayName || user.username}</h2>
            <p className="text-muted-foreground">@{user.username}</p>
          </div>
        </div>
        <Button variant="ghost" size="icon">
          <Settings className="h-5 w-5" />
        </Button>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">{user.bio || '소개가 없습니다.'}</p>
      </CardContent>
    </Card>
  );
}
