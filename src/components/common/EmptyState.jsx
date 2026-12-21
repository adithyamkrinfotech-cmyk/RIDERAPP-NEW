import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const EmptyState = ({ title = 'No data available', message = '', style }) => {
  return (
    <View style={[styles.container, style]}>
      <Text style={styles.title}>{title}</Text>
      {message ? <Text style={styles.message}>{message}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {},
  message: {},
});

export default EmptyState;
