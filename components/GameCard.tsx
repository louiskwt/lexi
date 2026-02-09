import colors from "@/constants/colors";
import type {Game} from "@/types";
import {Pressable, Text, View} from "react-native";

interface GameCardProps {
  game: Game;
  onPress: () => void;
}

export default function GameCard({game, onPress}: GameCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({pressed}) => ({
        backgroundColor: colors.surface,
        borderRadius: 16,
        padding: 20,
        marginBottom: 12,
        opacity: pressed ? 0.8 : 1,
      })}>
      <View style={{flexDirection: "row", alignItems: "center", gap: 12}}>
        <Text style={{fontSize: 28}}>{game.icon}</Text>
        <View style={{flex: 1}}>
          <Text
            style={{
              color: colors.text,
              fontSize: 18,
              fontWeight: "700",
            }}>
            {game.title}
          </Text>
          <Text
            style={{
              color: colors.textMuted,
              fontSize: 14,
              marginTop: 2,
            }}>
            {game.description}
          </Text>
        </View>
        <Text style={{color: colors.textMuted, fontSize: 20}}>›</Text>
      </View>
    </Pressable>
  );
}
