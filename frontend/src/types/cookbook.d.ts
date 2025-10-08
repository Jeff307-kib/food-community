import type { User } from "./users";

export interface Cookbook {
  id: string;
  title: string;
  content: string;
  created_at: string;
  updated_at: string;
  post_type: string;
  reaction: number;
  user: User;
  comments: CookbookComment[] | [];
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
  type: string;
  banner_image: string;
  published_at: string;
  steps: string;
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
