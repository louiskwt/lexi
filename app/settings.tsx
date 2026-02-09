import colors from "@/constants/colors";
import {Text, View} from "react-native";

export default function SettingsScreen() {
  return (
    <View style={{flex: 1, justifyContent: "center", alignItems: "center", padding: 20}}>
      <Text style={{color: colors.text, fontSize: 22, fontWeight: "700"}}>Settings</Text>
      <Text style={{color: colors.textMuted, marginTop: 8}}>Exam mode selection (IELTS / HKDSE) coming soon</Text>
    </View>
  );
}
