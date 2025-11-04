import React, { useState } from 'react';
import { View, TextInput, Button } from 'react-native';
import { createDespesa, updateDespesa } from '../services/api';

export default function FormScreen({ route, navigation }) {
  const despesa = route.params?.despesa;
  const [titulo, setTitulo] = useState(despesa?.titulo || '');
  const [valor, setValor] = useState(despesa?.valor || '');

  const salvar = async () => {
    if (despesa) {
      await updateDespesa(despesa.id, { titulo, valor });
    } else {
      await createDespesa({ titulo, valor });
    }
    navigation.goBack();
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <TextInput
        placeholder="Título"
        value={titulo}
        onChangeText={setTitulo}
        style={{ marginBottom: 10, borderBottomWidth: 1 }}
      />
      <TextInput
        placeholder="Valor"
        value={valor}
        onChangeText={setValor}
        keyboardType="numeric"
        style={{ marginBottom: 10, borderBottomWidth: 1 }}
      />
      <Button title="Salvar" onPress={salvar} />
    </View>
  );
}
