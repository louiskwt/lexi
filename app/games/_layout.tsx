import colors from "@/constants/colors";
import {Stack} from "expo-router";

export default function GamesLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {backgroundColor: colors.background},
        headerTintColor: colors.text,
        headerTitleStyle: {fontWeight: "700"},
        contentStyle: {backgroundColor: colors.background},
      }}
    />
  );
}
