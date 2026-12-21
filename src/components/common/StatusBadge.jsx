import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const BADGE_STYLES = {
  approved: {
    backgroundColor: '#DDF3E8',
    color: '#1E9E68',
    label: 'Approved',
  },
  rejected: {
    backgroundColor: '#F9D6D6',
    color: '#C62828',
    label: 'Rejected',
  },
  pending: {
    backgroundColor: '#FBE4D0',
    color: '#C26A12',
    label: 'Verification Pending',
  },
};

const StatusBadge = ({ type = 'pending', label, style, textStyle }) => {
  const config = BADGE_STYLES[type];

  return (
    <View
      style={[
        styles.badge,
        config && { backgroundColor: config.backgroundColor },
        style,
      ]}>
      <Text style={[styles.text, config && { color: config.color }, textStyle]}>
        {label || (config && config.label) || ''}
      </Text>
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
