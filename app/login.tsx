import { View, Text } from "react-native";
import CustomButton from "../components/CustomButton";
import { useRouter } from "expo-router";

export default function Login() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 22, marginBottom: 20 }}>🔑 Tela de Login</Text>
      
      <CustomButton
        title="Entrar"
        onPress={() => router.push("/loginc")}
      />
    </View>
  );
}
