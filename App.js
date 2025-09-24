import React, { useState } from 'react';
import { StyleSheet, Text, View, Pressable} from 'react-native';
import { StatusBar } from 'expo-status-bar';

const frasesMotivacionais = [
  "Acredite em você!",
  "Você é capaz de tudo!",
  "Nunca desista dos seus sonhos.",
  "O sucesso é a soma de pequenos esforços repetidos diariamente.",
  "A jornada é tão importante quanto o destino.",
  "Coragem é ir com medo mesmo.",
  "Seu futuro começa agora.",
  "Você é mais forte do que imagina.",
  "Todo dia é uma nova chance.",
  "Confie no processo."
];

export default function App() {
  const [frase, setFrase] = useState('');

  const novaFrase = () => {
    const indice = Math.floor(Math.random() * frasesMotivacionais.length);
    setFrase(frasesMotivacionais[indice]);
  };

  const limparFrase = () => {
    setFrase('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Frases</Text>

      <View style={styles.box}>
        <Text style={styles.fraseTexto}>
          {frase || ' '}
        </Text>
      </View>

      <View style={styles.botoesContainer}>
        <Pressable style={({ pressed }) => [styles.botao, pressed && styles.botaoPressionado]} onPress={novaFrase}>
          <Text style={styles.textoBotao}>Nova Frase</Text>
        </Pressable>
        <Pressable style={({ pressed }) => [styles.botao, pressed && styles.botaoPressionado]} onPress={limparFrase}>
          <Text style={styles.textoBotao}>Limpar</Text>
        </Pressable>
      </View>

      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#6c3fb5',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: '600',
    color: 'white',
    marginBottom: 40,
  },
  box: {
    width: '90%',
    minHeight: 150,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
  },
  fraseTexto: {
    fontSize: 20,
    color: '#333',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  botoesContainer: {
    flexDirection: 'row',
    gap: 16,
  },
  botao: {
    backgroundColor: 'white',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    minWidth: 120,
    alignItems: 'center',
  },
  botaoPressionado: {
    opacity: 0.7,
  },
  textoBotao: {
    color: '#6c3fb5',
    fontWeight: '600',
    fontSize: 16,
  },
});
