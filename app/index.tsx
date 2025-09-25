import { useEffect, useState } from "react";
import { View, Text, Image } from "react-native"; // adicionei Image
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function HomeScreen() {
  const [userEmail, setUserEmail] = useState<string | null>(null);

  useEffect(() => {
    async function loadData() {
      const email = await AsyncStorage.getItem("userEmail");
      setUserEmail(email);
    }
    loadData();
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Image
        source={require('../assets/images/ICONE_APP.png')}
        style={{ width: 80, height: 80, marginBottom: 20 }}
      />

      <Text style={{ fontSize: 24, fontWeight: "bold" }}>
        Bem-vindo ao Soundpró 🎵
      </Text>
      {userEmail && <Text style={{ marginTop: 10 }}>Usuário: {userEmail}</Text>}
    </View>
  );
}
