import React from 'react';
import { View, StyleSheet } from 'react-native';
import Icon from '../atoms/Icon';

export default function BottomNavigation() {
  return (
    <View style={styles.container}>
      <Icon name="home-outline" size={27} />
      <Icon name="reader-outline" size={27} />
      <Icon name="person" size={27} color="#2EB872" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingVertical: 18,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    elevation: 5,
  },
});
