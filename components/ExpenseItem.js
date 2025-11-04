import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function ExpenseItem({ item, onEdit, onDelete }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{item.titulo}</Text>
      <Text style={styles.value}>R$ {item.valor}</Text>
      <View style={styles.buttons}>
        <Button title="Editar" onPress={onEdit} />
        <Button title="Excluir" onPress={onDelete} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 12,
    marginVertical: 8,
    backgroundColor: '#f2f2f2',
    borderRadius: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  value: {
    fontSize: 14,
    marginBottom: 8,
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
