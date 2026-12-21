import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const EarningsBreakdown = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>EarningsBreakdown</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 16,
  },
});

export default EarningsBreakdown;
