// 밥구 모임(gatherings) 데이터 구조와 공통 규칙. 계획서 5.2절 기준.
// Firestore를 붙일 때도 이 타입을 그대로 쓰면 화면 코드를 거의 안 바꿔도 됩니다.

import type { LatLng } from "@/lib/geo";

export const CATEGORIES = [
  { key: "chicken", label: "치킨", emoji: "🍗" },
  { key: "pizza", label: "피자", emoji: "🍕" },
  { key: "jokbal", label: "족발/보쌈", emoji: "🍖" },
  { key: "chinese", label: "중식", emoji: "🥟" },
  { key: "bunsik", label: "분식", emoji: "🍢" },
  { key: "etc", label: "기타", emoji: "🍽️" },
] as const;

export type Category = (typeof CATEGORIES)[number];
export type CategoryKey = Category["key"];

/** 검색 반경 (미터): 500m · 1km · 3km */
export const RADIUS_OPTIONS = [500, 1000, 3000] as const;
export type RadiusMeters = (typeof RADIUS_OPTIONS)[number];

/** 희망 인원 2~6명 */
export const MIN_CAPACITY = 2;
export const MAX_CAPACITY = 6;

/** 모집중 → 모집완료 → 종료 */
export type GatheringStatus = "recruiting" | "full" | "closed";

export const STATUS_LABEL: Record<GatheringStatus, string> = {
  recruiting: "모집중",
  full: "모집완료",
  closed: "종료",
};

export type Gathering = {
  id: string;
  hostId: string;
  foodCategory: CategoryKey;
  foodName: string;
  /** 희망 인원 (방장 포함) */
  capacity: number;
  /** 참가자 ID 목록 (방장 포함). 현재 인원 = participantIds.length */
  participantIds: string[];
  radius: RadiusMeters;
  location: LatLng;
  /** geofire-common의 geohashForLocation()으로 계산해 저장 */
  geohash: string;
  placeName: string;
  meetAt: Date;
  status: GatheringStatus;
};

export type Message = {
  id: string;
  senderId: string;
  text: string;
  sentAt: Date;
};

export function getCategory(key: CategoryKey): Category {
  return (
    CATEGORIES.find((c) => c.key === key) ?? CATEGORIES[CATEGORIES.length - 1]
  );
}

/** 저장된 상태 + 시간/인원을 보고 실제 상태를 계산. 만날 시간이 지나면 종료. */
export function getStatus(g: Gathering, now = new Date()): GatheringStatus {
  if (g.status === "closed" || g.meetAt.getTime() < now.getTime())
    return "closed";
  if (g.participantIds.length >= g.capacity) return "full";
  return "recruiting";
}
