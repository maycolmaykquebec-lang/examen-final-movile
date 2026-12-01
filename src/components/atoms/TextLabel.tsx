
import React from 'react';
import { Text, StyleSheet } from 'react-native';

interface Props {
  text: string;
  secondary?: boolean;
}

export default function TextLabel({
  text,
  secondary = false,
}: Props) {
  return (
    <Text style={secondary ? styles.secondary : styles.primary}>
      {text}
    </Text>
  );
}

const styles = StyleSheet.create({
  primary: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333940',
  },
  secondary: {
    fontSize: 11,
    color: '#777777',
  },
});
