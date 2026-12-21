import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const BADGE_STYLES = {
  approved: {
    bg: '#DDF3E8',
    text: '#1E9E68',
    label: 'Approved',
  },
  rejected: {
    bg: '#F9D6D6',
    text: '#C62828',
    label: 'Rejected',
  },
  pending: {
    bg: '#FBE4D0',
    text: '#C26A12',
    label: 'Verification Pending',
  },
};

const StatusBadge = ({ type = 'pending' }) => {
  const config = BADGE_STYLES[type] || BADGE_STYLES.pending;

  return (
    <View style={[styles.badge, { backgroundColor: config.bg }]}>
      <Text style={[styles.text, { color: config.text }]}>{config.label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  text: {
    fontSize: 12,
    fontWeight: '500',
  },
});

export default StatusBadge;
