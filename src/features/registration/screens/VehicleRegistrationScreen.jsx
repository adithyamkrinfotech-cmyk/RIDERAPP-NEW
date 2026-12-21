import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const VehicleRegistrationScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>VehicleRegistrationScreen</Text>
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

export default VehicleRegistrationScreen;
