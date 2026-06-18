import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>🏠</Text>
      <Text style={styles.titulo}>Home</Text>
      <Text style={styles.subtitulo}>Bem-vindo ao app!</Text>
      <View style={styles.card}>
        <Text style={styles.cardTexto}>
          Use o menu lateral para navegar entre as telas.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#EAF4FF",
    padding: 24,
  },
  emoji: {
    fontSize: 64,
    marginBottom: 10,
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1565C0",
    marginBottom: 6,
  },
  subtitulo: {
    fontSize: 16,
    color: "#444",
    marginBottom: 24,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 18,
    width: "100%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  cardTexto: {
    fontSize: 15,
    color: "#333",
    textAlign: "center",
  },
});