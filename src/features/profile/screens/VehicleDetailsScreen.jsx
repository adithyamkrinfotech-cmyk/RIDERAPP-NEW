import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const VehicleDetailsScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>VehicleDetailsScreen</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {},
});

export default VehicleDetailsScreen;
