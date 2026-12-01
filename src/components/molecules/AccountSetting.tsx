import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Icon from '../atoms/Icon';

export default function AccountSetting() {
  return (
    <View style={styles.container}>
      <Icon name="person-circle-outline" />
      <Text style={styles.text}>Account setting</Text>
      <Icon name="create-outline" size={21} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    elevation: 2,
  },
  text: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: '#454C56',
  },
});
