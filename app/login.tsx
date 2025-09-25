// app/login.tsx
import { View, TextInput, Button, Text, Image } from "react-native";
import { useState } from "react";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center", padding: 20, backgroundColor: "#fff" }}>
      
      {/* Ícone no topo */}
      <Image
        source={require('../assets/images/ICONE_APP.png')} // troque pelo nome certo da sua imagem
        style={{ width: 100, height: 100, marginBottom: 30 }}
      />

      <Text style={{ fontSize: 28, fontWeight: "bold", marginBottom: 30 }}>Login</Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={{
          width: "100%",
          borderWidth: 1,
          borderColor: "#ccc",
          marginBottom: 15,
          padding: 12,
          borderRadius: 8,
        }}
      />
      <TextInput
        placeholder="Senha"
        value={senha}
        onChangeText={setSenha}
        secureTextEntry
        style={{
          width: "100%",
          borderWidth: 1,
          borderColor: "#ccc",
          marginBottom: 20,
          padding: 12,
          borderRadius: 8,
        }}
      />
      <Button title="Entrar" onPress={() => alert("Login realizado!")} />
    </View>
  );
}
