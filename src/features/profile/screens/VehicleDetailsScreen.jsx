import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const VehicleDetailsScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>VehicleDetailsScreen</Text>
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

export default VehicleDetailsScreen;
