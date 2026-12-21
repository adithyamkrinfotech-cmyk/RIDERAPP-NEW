import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const CustomHeader = ({ title = '', leftComponent = null, rightComponent = null, style }) => {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.side}>{leftComponent}</View>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.side}>{rightComponent}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  side: {},
  title: {},
});

export default CustomHeader;
