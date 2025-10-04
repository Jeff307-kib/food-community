import type { User } from "./users";

export interface Cookbook {
  id: string;
  title: string;
  content: string;
  created_at: string,
  updated_at: string,
  post_type: string,
  reaction: number,
  user: User,
  comments: CookbookComment [] | []
}

export interface CookbookComment {
  id: string;
  user_id: string;
  community_post_id: string;
  comment: string;
  created_at: string;
}

export interface CookbookMutationResponse {
  success: boolean;
  message: string;
}

export interface GetCookbookResponse {
  success: boolean;
  message: string;
  data: Cookbook [] | []
}
