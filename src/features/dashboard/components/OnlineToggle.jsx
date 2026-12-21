import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { DELIVERY_COLORS } from '../../delivery/services/deliveryService';

const OnlineToggle = ({ isOnline = true, onToggle, style }) => {
  return (
    <TouchableOpacity
      style={[styles.pill, style]}
      onPress={onToggle}
      activeOpacity={0.85}>
      <View
        style={[
          styles.track,
          isOnline ? styles.trackOnline : styles.trackOffline,
        ]}>
        <View
          style={[
            styles.thumb,
            isOnline ? styles.thumbOnline : styles.thumbOffline,
          ]}
        />
      </View>
      <Text style={styles.label}>{isOnline ? 'Online' : 'Offline'}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: DELIVERY_COLORS.white,
    paddingVertical: 7,
    paddingHorizontal: 10,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: DELIVERY_COLORS.cardBorder,
    elevation: 2,
  },
  track: {
    width: 38,
    height: 22,
    borderRadius: 11,
    justifyContent: 'center',
    paddingHorizontal: 2,
    marginRight: 8,
  },
  trackOnline: {
    backgroundColor: DELIVERY_COLORS.greenOnline,
  },
  trackOffline: {
    backgroundColor: DELIVERY_COLORS.textMuted,
  },
  thumb: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: DELIVERY_COLORS.white,
  },
  thumbOnline: {
    alignSelf: 'flex-end',
  },
  thumbOffline: {
    alignSelf: 'flex-start',
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: DELIVERY_COLORS.textPrimary,
  },
});

export default OnlineToggle;
