import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { EARNINGS_COLORS } from '../services/earningsService';

const STATUS_STYLE_MAP = {
  Paid: {
    bg: EARNINGS_COLORS.paidBg,
    text: EARNINGS_COLORS.paidText,
  },
  Processing: {
    bg: EARNINGS_COLORS.processingBg,
    text: EARNINGS_COLORS.processingText,
  },
  Failed: {
    bg: EARNINGS_COLORS.failedBg,
    text: EARNINGS_COLORS.failedText,
  },
};

const PaymentCard = ({ item }) => {
  const badgeStyle = STATUS_STYLE_MAP[item.status] || STATUS_STYLE_MAP.Paid;

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <View style={[styles.badge, { backgroundColor: badgeStyle.bg }]}>
          <Text style={[styles.badgeText, { color: badgeStyle.text }]}>
            {item.status}
          </Text>
        </View>
        <Text style={styles.amount}>{item.amount}</Text>
      </View>

      <View style={styles.detailRow}>
        <Text style={styles.detailKey}>Payout ID</Text>
        <Text style={styles.detailVal}>{item.payoutId}</Text>
      </View>

      <View style={styles.detailRow}>
        <Text style={styles.detailKey}>Initiated</Text>
        <Text style={styles.detailVal}>{item.initiated}</Text>
      </View>

      <View style={styles.detailRow}>
        <Text style={styles.detailKey}>{item.dateLabel}</Text>
        <Text
          style={[
            styles.detailVal,
            item.isErrorReason && styles.errorReasonText,
          ]}>
          {item.dateValue}
        </Text>
      </View>

      <View style={styles.detailRow}>
        <Text style={styles.detailKey}>Bank Acc</Text>
        <Text style={styles.detailVal}>{item.bankAcc}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: EARNINGS_COLORS.white,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: EARNINGS_COLORS.border,
    marginBottom: 12,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  badge: {
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 8,
  },
  badgeText: {
    fontSize: 12.5,
    fontWeight: '600',
  },
  amount: {
    fontSize: 15,
    fontWeight: '700',
    color: EARNINGS_COLORS.textPrimary,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6,
  },
  detailKey: {
    fontSize: 13,
    color: EARNINGS_COLORS.textSecondary,
  },
  detailVal: {
    fontSize: 13,
    fontWeight: '500',
    color: EARNINGS_COLORS.textPrimary,
  },
  errorReasonText: {
    color: EARNINGS_COLORS.coral,
    fontWeight: '600',
  },
});

export default PaymentCard;
