export interface User {
  id: string;
  email: string;
  username: string;
  displayName?: string;
  avatarUrl?: string;
  bio?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Roadmap {
  id: string;
  userId: string;
  title: string;
  description?: string;
  category: string;
  nodes: RoadmapNode[];
  edges: RoadmapEdge[];
  isPublic: boolean;
  forkCount: number;
  starCount: number;
  viewCount: number;
  forkedFrom?: string;
  createdAt: string;
  updatedAt: string;
  user: User;
}

export interface RoadmapNode {
  id: string;
  type: string;
  position: { x: number; y: number };
  data: { label: string; [key: string]: any };
}

export interface RoadmapEdge {
  id: string;
  source: string;
  target: string;
}

export interface Post {
  id: string;
  userId: string;
  roadmapId?: string;
  nodeId?: string;
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  coverImage?: string;
  tags: string[];
  likeCount: number;
  commentCount: number;
  viewCount: number;
  isPublished: boolean;
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
  user: User;
  roadmap?: Roadmap;
}

export interface Comment {
  id: string;
  userId: string;
  postId: string;
  parentId?: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  user: User;
  replies?: Comment[];
}

export interface Activity {
  id: string;
  userId: string;
  activityType: 'post' | 'roadmap' | 'comment' | 'like' | 'chat';
  targetId?: string;
  targetType?: string;
  score: number;
  createdAt: string;
}

export interface Notification {
  id: string;
  recipientId: string;
  actorId?: string;
  type: 'follow' | 'like' | 'comment' | 'mention';
  targetId?: string;
  targetType?: string;
  message?: string;
  isRead: boolean;
  createdAt: string;
  actor?: User;
}
