import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const PersonalInformationScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>PersonalInformationScreen</Text>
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

export default PersonalInformationScreen;
