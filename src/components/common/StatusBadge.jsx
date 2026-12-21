import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const StatusBadge = ({ label = '', style, textStyle }) => {
  return (
    <View style={[styles.badge, style]}>
      <Text style={[styles.text, textStyle]}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {},
});

export default StatusBadge;
