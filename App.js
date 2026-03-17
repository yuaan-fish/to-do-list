import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, FlatList } from 'react-native';
import React, {useState} from 'react';

export default function App() {
  const [tarefa, setTarefa] = useState('');
  const [lista, setLista] = useState([]);


   const adicionarTarefa = () => {
    if (tarefa.trim().length > 0) {
      setLista([...lista, { id: Date.now().toString(), texto: tarefa, concluida: false }]);
      setTarefa(''); 
    }
  };

  const alternarConcluida = (id) => {
    setLista(prevLista =>
    prevLista.map(item =>
      item.id === id
        ? { ...item, concluida: !item.concluida }
        : item
    )
  );
  };

   const removerTarefa = (id) => {
    setLista(lista.filter(item => item.id !== id));
  };

  return (

    <View style={styles.container}>
      <StatusBar style="auto"/>

      <Text style={styles.titulo}>To Do List</Text>

    <View style={styles.inputContainer}>
        <TextInput 
          style={styles.input}
          placeholder="Nova tarefa..."
          value={tarefa}
          onChangeText={setTarefa}
        />
        
    <TouchableOpacity style={styles.botaoAdd} onPress={adicionarTarefa}>
          <Text style={{color: '#fff', fontSize: 18}}>Adicionar</Text>
        </TouchableOpacity>
    </View>

    <FlatList 
        data={lista}
        extraData={lista}
        keyExtractor={item => item.id}
        style={{ width: '100%' }}
        renderItem={({ item }) => (
            <View style={styles.item}>

            <TouchableOpacity 
              onPress={() => alternarConcluida(item.id)} 
              style={{flex: 1, marginRight: 10}}>

              <Text 
              style={[styles.textoTarefa, 
              item.concluida && styles.tarefaConcluida]}>
                {item.texto}
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity onPress={() => removerTarefa(item.id)}>
              <Text style={{color: 'red'}}>Excluir</Text>
            </TouchableOpacity>

          </View>
        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 20,
    backgroundColor: '#f5f5f5',
    alignItems: 'stretch',
    justifyContent: 'flex-start',
  },
  titulo: { 
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10, 
    textAlign: 'center',
  },
  inputContainer: { 
    flexDirection: 'row', 
    marginBottom: 20,
    width:'100%',
   },
  input: { 
    flex: 1, 
    borderWidth: 1, 
    borderColor: '#ddd', 
    padding: 12, 
    borderRadius: 5, 
    backgroundColor: '#fff',
   },
  botaoAdd: { 
    backgroundColor: '#2196F3', 
    paddingHorizontal: 15, 
    marginLeft: 10, 
    borderRadius: 5, 
    justifyContent: 'center',
   },
  item: { 
    flexDirection: 'row', 
    backgroundColor: '#fff', 
    padding: 15, 
    borderRadius: 5, 
    marginBottom: 10, 
    alignItems: 'center',
    elevation: 1 
  },
  textoTarefa: { 
    fontSize: 16,
   },
  tarefaConcluida: { 
    textDecorationLine: 'line-through', 
    color: '#aaa' }
});