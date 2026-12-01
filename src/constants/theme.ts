import { useColorScheme } from "react-native";

export type AppColors = {
  primary: string;
  primarySoft: string;
  onPrimary: string;
  text: string;
  textSecondary: string;
  background: string;
  card: string;
  border: string;
};

const palette: Record<"light" | "dark", AppColors> = {
  light: {
    primary: "#F26B3A",
    primarySoft: "#FFF0E8",
    onPrimary: "#FFFFFF",
    text: "#1C1C1E",
    textSecondary: "#6B6F76",
    background: "#F7F7F8",
    card: "#FFFFFF",
    border: "#E6E6E9",
  },
  dark: {
    primary: "#FF8A5C",
    primarySoft: "#3A2419",
    onPrimary: "#1C1C1E",
    text: "#F2F2F3",
    textSecondary: "#A1A5AC",
    background: "#0E0E10",
    card: "#1C1C1F",
    border: "#2C2C30",
  },
};

/** 현재 라이트/다크 모드에 맞는 색상 */
export function useColors(): AppColors {
  return palette[useColorScheme() === "dark" ? "dark" : "light"];
}

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;
export const Radius = { sm: 8, md: 12, lg: 16, pill: 999 } as const;
