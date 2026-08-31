export type LinkItem = {
  /** 클릭 수 집계 시 링크를 식별하는 키 */
  id: string;
  title: string;
  /** 카드 제목 아래 보조 설명. 없으면 렌더하지 않는다. */
  description?: string;
  url: string;
  icon: IconName;
  /** 누적 클릭 수. 아직 집계 전이면 undefined. */
  clicks?: number;
};

export type Profile = {
  name: string;
  /** 페이지 URL과 프로필에 함께 노출되는 핸들 (@ 제외) */
  handle: string;
  bio: string;
  /** public/ 아래 이미지 경로. null이면 이니셜 아바타로 대체된다. */
  avatarUrl: string | null;
};

export type IconName =
  | "github"
  | "linkedin"
  | "instagram"
  | "youtube"
  | "mail"
  | "rss"
  | "link";
