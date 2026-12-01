// 화면 확인용 임시 데이터
// 로그인(Firebase Auth)과 Firestore를 붙이면 이 파일을 실제 데이터로 대체

import type { Gathering, Message } from "@/lib/gathering";
import type { LatLng } from "@/lib/geo";

/** 로그인 연결 전 임시 "나" */
export const ME_ID = "me";

export const USERS: Record<string, string> = {
  me: "밥구러",
  u1: "민지",
  u2: "현우",
  u3: "준호",
  u4: "서연",
  u5: "지훈",
};

export function nickname(userId: string): string {
  return USERS[userId] ?? "알 수 없음";
}

/** expo-location 연결 전 임시 내 위치 */
export const MY_LOCATION: LatLng = { latitude: 37.5665, longitude: 126.978 };

const now = Date.now();
const inMinutes = (m: number) => new Date(now + m * 60_000);
const near = (dLat: number, dLng: number): LatLng => ({
  latitude: MY_LOCATION.latitude + dLat,
  longitude: MY_LOCATION.longitude + dLng,
});

export const GATHERINGS: Gathering[] = [
  {
    id: "g1",
    hostId: "u1",
    foodCategory: "chicken",
    foodName: "반반치킨 한 마리",
    capacity: 3,
    participantIds: ["u1"],
    radius: 1000,
    location: near(0.002, 0),
    geohash: "",
    placeName: "기숙사 A동 1층 로비",
    meetAt: inMinutes(45),
    status: "recruiting",
  },
  {
    id: "g2",
    hostId: "me",
    foodCategory: "pizza",
    foodName: "라지 피자 한 판",
    capacity: 4,
    participantIds: ["me", "u2"],
    radius: 500,
    location: near(0.003, 0.001),
    geohash: "",
    placeName: "학생회관 앞 벤치",
    meetAt: inMinutes(90),
    status: "recruiting",
  },
  {
    id: "g3",
    hostId: "u3",
    foodCategory: "jokbal",
    foodName: "족발 대(大)",
    capacity: 4,
    participantIds: ["u3", "u4", "u5", "me"],
    radius: 1000,
    location: near(-0.004, 0.003),
    geohash: "",
    placeName: "정문 편의점 앞",
    meetAt: inMinutes(120),
    status: "full",
  },
  {
    id: "g4",
    hostId: "u4",
    foodCategory: "chinese",
    foodName: "짜장·짬뽕·탕수육 세트",
    capacity: 3,
    participantIds: ["u4"],
    radius: 3000,
    location: near(0.016, -0.004),
    geohash: "",
    placeName: "역 2번 출구 앞",
    meetAt: inMinutes(180),
    status: "recruiting",
  },
  {
    id: "g5",
    hostId: "u5",
    foodCategory: "bunsik",
    foodName: "떡볶이 + 튀김 세트",
    capacity: 2,
    participantIds: ["u5"],
    radius: 1000,
    location: near(-0.003, -0.002),
    geohash: "",
    placeName: "도서관 정문",
    meetAt: inMinutes(30),
    status: "recruiting",
  },
  {
    // 만날 시간이 지난 모임 → 목록에서 숨겨져야 함
    id: "g6",
    hostId: "u2",
    foodCategory: "pizza",
    foodName: "어제 시킨 피자",
    capacity: 3,
    participantIds: ["u2", "u1"],
    radius: 1000,
    location: near(0.001, 0.001),
    geohash: "",
    placeName: "기숙사 B동",
    meetAt: inMinutes(-60),
    status: "recruiting",
  },
];

/** gatherings/{모임ID}/messages */
export const MESSAGES: Record<string, Message[]> = {
  g2: [
    {
      id: "m1",
      senderId: "u2",
      text: "안녕하세요! 저 페퍼로니 좋아요",
      sentAt: inMinutes(-20),
    },
    {
      id: "m2",
      senderId: "me",
      text: "좋아요 반반으로 시킬까요?",
      sentAt: inMinutes(-18),
    },
    { id: "m3", senderId: "u2", text: "네 좋아요 👍", sentAt: inMinutes(-17) },
  ],
  g3: [
    {
      id: "m4",
      senderId: "u3",
      text: "인원 다 모였네요! 7시 반에 주문할게요",
      sentAt: inMinutes(-40),
    },
    {
      id: "m5",
      senderId: "u4",
      text: "막국수 추가 가능할까요?",
      sentAt: inMinutes(-35),
    },
    { id: "m6", senderId: "u3", text: "네 추가할게요", sentAt: inMinutes(-33) },
  ],
};

export function getGathering(id: string | undefined): Gathering | undefined {
  return GATHERINGS.find((g) => g.id === id);
}
