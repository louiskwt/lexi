import colors from "@/constants/colors";
import {Text, View} from "react-native";

export default function WordFinderScreen() {
  return (
    <View style={{flex: 1, justifyContent: "center", alignItems: "center", padding: 20}}>
      <Text style={{fontSize: 40, marginBottom: 12}}>🔍</Text>
      <Text style={{color: colors.text, fontSize: 22, fontWeight: "700"}}>Word Finder</Text>
      <Text style={{color: colors.textMuted, marginTop: 8, textAlign: "center"}}>Game coming soon</Text>
    </View>
  );
}
