import React, { useEffect, useState } from 'react';
import {
  View,
  Button,
  FlatList,
  Modal,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';
import { getDespesas, deleteDespesa } from '../services/api';
import { useIsFocused } from '@react-navigation/native';
import ExpenseItem from '../components/ExpenseItem';

export default function HomeScreen({ navigation }) {
  const [despesas, setDespesas] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const isFocused = useIsFocused();

  const carregar = async () => {
    try {
      const data = await getDespesas();
      console.log('[UI] carregar -> got', Array.isArray(data) ? data.length : typeof data);
      setDespesas(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('[UI] erro carregar despesas:', err);
    }
  };

  useEffect(() => {
    if (isFocused) carregar();
  }, [isFocused]);

  const confirmarExclusao = (id) => {
    console.log('[UI] abrir modal confirmarExclusao', id);
    setSelectedId(id);
    setModalVisible(true);
  };

  const executarExclusao = async (id) => {
    setModalVisible(false); 
    try {
      console.log('[UI] executando exclusão', id);
      const prev = despesas;
      setDespesas(prev.filter(d => String(d.id) !== String(id)));

      const res = await deleteDespesa(id);
      console.log('[UI] exclusão concluída (API):', res);

      await carregar();
    } catch (e) {
      console.error('[UI] erro excluir despesa:', e);
      await carregar();
    } finally {
      setSelectedId(null);
    }
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Button title="Nova Despesa" onPress={() => navigation.navigate('Formulário')} />

      <FlatList
        data={despesas}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <ExpenseItem
            item={item}
            onEdit={() => navigation.navigate('Formulário', { despesa: item })}
            onDelete={() => confirmarExclusao(item.id)}
          />
        )}
        contentContainerStyle={{ paddingVertical: 8 }}
      />

      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Confirmar exclusão</Text>
            <Text style={styles.modalText}>Deseja realmente excluir esta despesa?</Text>

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.button, styles.cancelButton]}
                onPress={() => {
                  console.log('[UI] exclusão cancelada pelo usuário', selectedId);
                  setModalVisible(false);
                  setSelectedId(null);
                }}
              >
                <Text style={styles.cancelText}>Cancelar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.button, styles.deleteButton]}
                onPress={() => {
                  if (selectedId != null) executarExclusao(selectedId);
                }}
              >
                <Text style={styles.deleteText}>Excluir</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalBox: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 8,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
  },
  modalText: {
    fontSize: 15,
    marginBottom: 16,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  button: {
    paddingVertical: Platform.OS === 'ios' ? 12 : 8,
    paddingHorizontal: 14,
    borderRadius: 8,
    minWidth: 90,
    alignItems: 'center',
    marginLeft: 8,
  },
  cancelButton: {
    backgroundColor: '#e6e6e6',
  },
  deleteButton: {
    backgroundColor: '#ff4d4f',
  },
  cancelText: {
    fontWeight: '600',
    color: '#333',
  },
  deleteText: {
    fontWeight: '600',
    color: '#fff',
  },
});
