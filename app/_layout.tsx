import colors from "@/constants/colors";
import {Stack} from "expo-router";
import {StatusBar} from "expo-status-bar";

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: {backgroundColor: colors.background},
          headerTintColor: colors.text,
          headerTitleStyle: {fontWeight: "700"},
          contentStyle: {backgroundColor: colors.background},
        }}>
        <Stack.Screen name="index" options={{title: "Lexi", headerTitleAlign: "center"}} />
        <Stack.Screen name="games" options={{headerShown: false}} />
        <Stack.Screen name="settings" options={{title: "Settings"}} />
      </Stack>
    </>
  );
}
