import GameCard from "@/components/GameCard";
import colors from "@/constants/colors";
import type {Game} from "@/types";
import {useRouter} from "expo-router";
import {ScrollView, Text} from "react-native";

const games: Game[] = [
  {
    id: "word-finder",
    title: "Word Finder",
    description: "Find hidden words in a grid of letters",
    icon: "🔍",
  },
  {
    id: "wordle",
    title: "Vocab Guess",
    description: "Guess the word in 6 tries",
    icon: "🟩",
  },
  {
    id: "spelling",
    title: "Spell It",
    description: "Listen and spell the word correctly",
    icon: "✏️",
  },
];

export default function HomeScreen() {
  const router = useRouter();

  return (
    <ScrollView contentContainerStyle={{padding: 20, paddingBottom: 40}} style={{flex: 1}}>
      <Text
        style={{
          color: colors.primary,
          fontSize: 14,
          fontWeight: "600",
          textTransform: "uppercase",
          letterSpacing: 1.5,
          marginBottom: 4,
        }}>
        Mini Games
      </Text>
      <Text
        style={{
          color: colors.textMuted,
          fontSize: 14,
          marginBottom: 20,
        }}>
        Choose a game to practice your vocabulary
      </Text>

      {games.map((game) => (
        <GameCard key={game.id} game={game} onPress={() => router.push(`/games/${game.id}`)} />
      ))}
    </ScrollView>
  );
}
