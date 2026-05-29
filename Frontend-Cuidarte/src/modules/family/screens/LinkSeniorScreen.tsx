import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppButton } from '@/common/components/AppButton';
import { Card } from '@/common/components/Card';
import { FormInput } from '@/common/components/FormInput';
import { Screen } from '@/common/components/Screen';
import { colors } from '@/common/styles/theme';
import { useAppStore } from '@/store/AppStore';

type LinkSeniorScreenProps = {
  onDone?: () => void;
  onLink?: (value: { name: string; code: string }) => void;
  onClose?: () => void;
  embedded?: boolean;
};

export function LinkSeniorScreen({ onDone, onLink, onClose, embedded = false }: LinkSeniorScreenProps) {
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const { addNotification } = useAppStore();

  const content = (
    <View style={styles.wrapper}>
      <Pressable onPress={onClose ?? onDone} style={styles.closeButton} accessibilityRole="button" accessibilityLabel="Cerrar vinculación">
        <Ionicons name="close" size={22} color={colors.muted} />
      </Pressable>
      <Card style={styles.card}>
        <Text style={styles.title}>Vincular con adulto mayor</Text>
        <Text style={styles.text}>Ingresa el ID que aparece en la app del adulto mayor.</Text>
        <FormInput label="Nombre del adulto mayor" value={name} onChangeText={setName} placeholder="Ej: María García" />
        <FormInput label="Código ID único" value={code} onChangeText={setCode} placeholder="Ej: 1234567890" />
        <AppButton
          title="Vincular"
          disabled={!name || !code}
          onPress={() => {
            onLink?.({ name, code });
            addNotification(`Cuenta vinculada: ${name}`, 'success');
            onDone?.();
          }}
        />
      </Card>
    </View>
  );

  if (embedded) {
    return <View style={styles.embedded}>{content}</View>;
  }

  return <Screen>{content}</Screen>;
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'relative',
    padding: 20,
  },
  closeButton: {
    position: 'absolute',
    top: 26,
    right: 26,
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f3f4f6',
    zIndex: 3,
  },
  card: { gap: 12 },
  title: { color: colors.primary, fontSize: 20, fontWeight: '900' },
  text: { color: colors.muted, fontSize: 13 },
});
