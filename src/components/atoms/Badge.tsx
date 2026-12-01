import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface Props {
  number: number;
}

export default function Badge({ number }: Props) {
  return (
    <View style={styles.badge}>
      <Text style={styles.text}>{number}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    backgroundColor: '#EF4444',
    width: 14,
    height: 14,
    borderRadius: 7,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: '#FFFFFF',
    fontSize: 9,
  },
});
