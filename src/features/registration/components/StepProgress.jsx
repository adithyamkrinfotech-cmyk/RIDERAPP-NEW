import React from 'react';
import { View, StyleSheet } from 'react-native';
import COLORS from '../../../constants/colors';

const StepProgress = ({ activeStep = 2 }) => {
  return (
    <View style={styles.container}>
      {[1, 2, 3].map((step) => (
        <View
          key={step}
          style={[
            styles.bar,
            step === activeStep ? styles.activeBar : styles.inactiveBar,
          ]}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginBottom: 22,
  },
  bar: {
    width: 64,
    height: 3.5,
    borderRadius: 2,
  },
  activeBar: {
    backgroundColor: COLORS.primary,
  },
  inactiveBar: {
    backgroundColor: '#D0D0D3',
  },
});

export default StepProgress;
