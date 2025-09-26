import { View, Text } from "react-native";
import CustomButton from "../components/CustomButton";
import { useRouter } from "expo-router";

export default function Musicas() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 22, marginBottom: 20 }}>🎶 Musica tocando no momento</Text>
      
      <CustomButton
        title="Abrir Detalhes"
        onPress={() => router.push("./musica_player")}
      />
    </View>
  );
}
