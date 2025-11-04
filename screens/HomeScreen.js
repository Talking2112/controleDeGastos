import React, { useEffect, useState } from 'react';
import { View, Button, FlatList, Alert } from 'react-native';
import { getDespesas, deleteDespesa } from '../services/api';
import { useIsFocused } from '@react-navigation/native';
import ExpenseItem from '../components/ExpenseItem';

export default function HomeScreen({ navigation }) {
  const [despesas, setDespesas] = useState([]);
  const isFocused = useIsFocused();

  const carregar = async () => {
    const data = await getDespesas();
    setDespesas(data);
  };

  useEffect(() => {
    if (isFocused) carregar();
  }, [isFocused]);

  const confirmarExclusao = (id) => {
    Alert.alert('Confirmar', 'Deseja excluir esta despesa?', [
      { text: 'Cancelar' },
      {
        text: 'Excluir',
        onPress: async () => {
          await deleteDespesa(id);
          carregar();
        },
      },
    ]);
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Button title="Nova Despesa" onPress={() => navigation.navigate('Formulário')} />
      <FlatList
        data={despesas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ExpenseItem
            item={item}
            onEdit={() => navigation.navigate('Formulário', { despesa: item })}
            onDelete={() => confirmarExclusao(item.id)}
          />
        )}
      />
    </View>
  );
}
