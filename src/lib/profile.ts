import type { LinkItem, Profile } from "@/lib/types";

/**
 * 와이어프레임 확인용 더미 데이터.
 * 실제 내용과 프로필 사진은 나중에 교체하고,
 * MongoDB Atlas 연동 시 이 모듈을 조회 함수로 바꾼다.
 */
export const profile: Profile = {
  name: "김쿨로",
  handle: "coolro",
  bio: "세계 최강 바이브코더",
  avatarUrl: "/avatar-placeholder.png",
};

export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com/", icon: "github" },
  {
    id: "linkedin",
    title: "LinkedIn",
    url: "https://www.linkedin.com/",
    icon: "linkedin",
  },
  { id: "blog", title: "Blog", url: "https://example.com/blog", icon: "rss" },
];
