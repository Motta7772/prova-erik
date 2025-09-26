// app/_layout.tsx
import { Drawer } from "expo-router/drawer";
import { Ionicons } from "@expo/vector-icons";

export default function Layout() {
  return (
    <Drawer
      screenOptions={{
        headerShown: true,             // header topo
        drawerActiveTintColor: "#6200EE", 
        drawerLabelStyle: { fontSize: 16 },
      }}
    >
      {/* Telas visíveis no Drawer */}
      <Drawer.Screen
        name="index"
        options={{
          drawerLabel: "Soundpró",
          title: "Início",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="musical-notes" size={size} color={color} />
          ),
        }}
      />

      <Drawer.Screen
        name="musicas"
        options={{
          drawerLabel: "Músicas",
          title: "Músicas",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="headset" size={size} color={color} />
          ),
        }}
      />

      <Drawer.Screen
        name="podcast"
        options={{
          drawerLabel: "Podcast",
          title: "Podcast",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="mic" size={size} color={color} />
          ),
        }}

        
      />

      {/* Telas invisíveis no Drawer, mas com header */}
      <Drawer.Screen
        name="musica_player"
        options={{
          drawerItemStyle: { height: 0 }, // esconde do menu
          title: "Player",                // título no header
        }}
      />

      <Drawer.Screen
        name="loginc"
        options={{
          drawerItemStyle: { height: 0 },
          title: "Login",                 // título no header
        }}
      />

      <Drawer.Screen
        name="login"
        options={{
          drawerLabel: "Login",
          title: "Login",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="log-in" size={size} color={color} />
          ),
        }}
      />

    </Drawer>
  );
}
