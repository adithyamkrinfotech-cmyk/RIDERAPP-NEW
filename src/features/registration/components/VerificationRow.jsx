import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import COLORS from '../../../constants/colors';
import StatusBadge from '../../../components/common/StatusBadge';

const ICON_CONFIG = {
  completed: { bg: COLORS.primary, symbol: '✓' },
  approved: { bg: '#1E9E68', symbol: '✓' },
  rejected: { bg: '#C62828', symbol: '✕' },
  pending: { bg: '#C26A12', symbol: '!' },
};

const VerificationRow = ({
  title,
  iconType = null,
  badgeType = null,
  highlighted = false,
  onPress,
}) => {
  const icon = iconType ? ICON_CONFIG[iconType] : null;

  return (
    <TouchableOpacity
      style={[styles.row, highlighted && styles.highlightedRow]}
      onPress={onPress}
      activeOpacity={0.75}
    >
      <View style={styles.leftContent}>
        {icon && (
          <View style={[styles.iconCircle, { backgroundColor: icon.bg }]}>
            <Text style={styles.iconSymbol}>{icon.symbol}</Text>
          </View>
        )}
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
      </View>

      <View style={styles.rightContent}>
        {badgeType && <StatusBadge type={badgeType} />}
        <Text style={styles.chevron}>›</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  row: {
    minHeight: 52,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E6E6EA',
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
  },
  highlightedRow: {
    borderColor: COLORS.primary,
  },
  leftContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 10,
  },
  iconCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconSymbol: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '700',
  },
  title: {
    fontSize: 14.5,
    fontWeight: '500',
    color: COLORS.textPrimary,
    flex: 1,
  },
  rightContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  chevron: {
    fontSize: 22,
    color: '#8E8E93',
    lineHeight: 24,
  },
});

export default VerificationRow;
