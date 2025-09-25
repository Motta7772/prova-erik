import { View, Text, Image } from "react-native";

export default function PodcastScreen() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Image source={{ uri: "https://.../podcast-icon.png" }} style={{ width: 100, height: 100, marginBottom: 20 }} />
      <Text style={{ fontSize: 22 }}>🎤 Podcasts em breve...</Text>
    </View>
  );
}
