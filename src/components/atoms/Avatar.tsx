
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function Avatar() {
  return (
    <View style={styles.container}>
      <Ionicons name="person" size={32} color="#555B65" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 48,
    height: 48,
    backgroundColor: '#E5E7EB',
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
