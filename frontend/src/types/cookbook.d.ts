import type { User } from "./users";

export interface Cookbook {
  id: string;
  title: string;
  content: string;
  created_at: string;
  updated_at: string;
  post_type: string;
  user: User;
  comments: CookbookComment[] | [];
  reactions: Reaction[] | [];
}

export interface CookbookComment {
  id: string;
  user: User;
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
  data: Cookbook[] | [];
}

export interface GetCookbookByIdResponse {
  success: boolean;
  message: string;
  data: Cookbook;
}

export interface ResourceStep {
  title: string;
  text: string;
  image?: string | null;
  video?: string | null;
}

export interface Resource {
  id: string;
  title: string;
  content: string;
  image_url: string,
  file_url: string,
  type: string;
  created_at: string;
}

export interface GetResourceResponse {
  success: boolean;
  message: string;
  data: Resource[] | [];
}

export interface GetResourceById {
  success: boolean;
  message: string;
  data: Resource;
}

export interface GetCookbookCommentResponse {
  success: boolean;
  message: string;
  data: CookbookComment [] | [];
}


export interface Reaction {
  user_id: string
}