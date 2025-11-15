import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  FlatList, 
  Image,
  ActivityIndicator, // Bônus: Indicador de carregamento
  Alert // Bônus: Para exibir erros
} from 'react-native';

// URL da API que retorna a lista de personagens
const API_URL = 'https://rickandmortyapi.com/api/character'; // [cite: 15]

export default function App() {
  // 1. Usar useState para armazenar os dados [cite: 32]
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true); // Estado para o indicador de carregamento
  const [error, setError] = useState(null); // Estado para erros

  // 2. Usar useEffect para buscar os dados ao montar a tela [cite: 33]
  useEffect(() => {
    fetchCharacters();
  }, []); // O array vazio [] garante que a função execute apenas uma vez (ao montar)

  const fetchCharacters = async () => {
    setLoading(true); // Inicia o carregamento
    setError(null); // Reseta qualquer erro anterior
    try {
      const response = await fetch(API_URL); // Faz a requisição à API [cite: 14]
      
      // Checa se a resposta foi bem-sucedida (status 200)
      if (!response.ok) {
        throw new Error(`Erro de rede: ${response.status}`);
      }

      const data = await response.json();
      
      // A API retorna os personagens em 'data.results'
      setCharacters(data.results); // Armazena a lista de personagens
      
    } catch (e) {
      console.error("Erro ao buscar a API:", e);
      setError("Falha ao carregar os dados. Verifique sua conexão."); // Trata e exibe erro 
      Alert.alert("Erro", "Falha ao carregar os personagens. Tente novamente.");
    } finally {
      setLoading(false); // Finaliza o carregamento, independente do resultado
    }
  };

  // Componente de Card para cada personagem [cite: 23]
  const CharacterCard = ({ character }) => (
    // 3. Layout: Card com borda, padding e espaçamento [cite: 37, 40]
    <View style={styles.card}> 
      
      {/* Imagem do personagem: no topo ou à esquerda [cite: 24, 38] */}
      <Image 
        source={{ uri: character.image }} 
        style={styles.image} 
      />
      
      <View style={styles.infoContainer}>
        {/* Título (Nome) estilizado [cite: 25, 39] */}
        <Text style={styles.name}>{character.name}</Text>
        
        {/* ID do personagem [cite: 28] */}
        <Text style={styles.detail}>ID: {character.id}</Text> 

        {/* Status (Alive / Dead / Unknown) [cite: 26] */}
        <Text style={styles.detail}>Status: {character.status}</Text>
        
        {/* Espécie (species) [cite: 27] */}
        <Text style={styles.detail}>Espécie: {character.species}</Text>
      </View>
    </View>
  );

  // Exibir indicador de carregamento 
  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#00aaff" />
        <Text style={{ marginTop: 10 }}>Carregando Personagens...</Text>
      </View>
    );
  }

  // Exibir erro, se houver 
  if (error) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.errorText}>{error}</Text>
        {/* Bônus: Implementar botão "Recarregar lista" [cite: 43] */}
        <Text style={styles.reloadButton} onPress={fetchCharacters}>
            Recarregar Lista
        </Text>
      </View>
    );
  }

return (
  <View style={styles.container}>
    <Text style={styles.header}>Lista de Personagens Rick & Morty 🧪</Text>

    <FlatList
      data={characters}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => <CharacterCard character={item} />}
      contentContainerStyle={styles.list}
    />
  </View>
);

}

// Estilos básicos [cite: 12]
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    paddingTop: 50, // Espaço para a barra de status
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 15,
    color: '#00aaff',
  },
  list: {
    paddingHorizontal: 10,
  },
  // Estilo do Card [cite: 37]
  card: {
    flexDirection: 'row', // Para a imagem ficar ao lado do texto
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 15, // Espaçamento entre cards [cite: 40]
    elevation: 3, // Sombra para Android
    shadowColor: '#000', // Sombra para iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  // Estilo da Imagem [cite: 24]
  image: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 10,
  },
  infoContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  // Título (nome) estilizado [cite: 39]
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  // Estilo para os detalhes (status, espécie, id)
  detail: {
    fontSize: 14,
    color: '#666',
  },
  // Estilos para Carregamento e Erro
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 18,
    color: 'red',
    textAlign: 'center',
    margin: 20,
  },
  reloadButton: {
    marginTop: 15,
    fontSize: 16,
    color: '#00aaff',
    fontWeight: 'bold',
  }
});