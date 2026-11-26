export type UserRole = 'user' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  handicap?: number;
  status: 'active' | 'suspended';
  createdAt: string;
}

export type PostCategory = 'notice' | 'rounding' | 'free' | 'gear';

export interface RoundingMeta {
  golfCourse: string;
  date: string;
  teeTime: string;
  targetHandicap: string;
  maxParticipants: number;
  currentParticipants: number;
  cost: string;
  status: 'recruiting' | 'closed';
}

export interface Comment {
  id: string;
  postId: string;
  authorId: string;
  authorName: string;
  authorRole: UserRole;
  content: string;
  createdAt: string;
}

export interface Post {
  id: string;
  category: PostCategory;
  title: string;
  content: string;
  authorId: string;
  authorName: string;
  authorRole: UserRole;
  isPinned: boolean;
  viewCount: number;
  likeCount: number;
  createdAt: string;
  roundingMeta?: RoundingMeta;
  comments?: Comment[];
}
