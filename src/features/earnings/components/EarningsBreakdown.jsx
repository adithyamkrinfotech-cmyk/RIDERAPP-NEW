import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { EARNINGS_COLORS } from '../services/earningsService';

const EarningsBreakdown = ({ activity }) => {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <View>
          <Text style={styles.title}>Delivery Pay</Text>
          <Text style={styles.subtitle}>{activity.deliveriesCount}</Text>
        </View>
        <Text style={styles.positiveAmount}>{activity.deliveryPay}</Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.row}>
        <View>
          <Text style={styles.title}>Incentive Pay</Text>
          <Text style={styles.subtitle}>Target Bonus + Peak hours</Text>
        </View>
        <Text style={styles.positiveAmount}>{activity.incentivePay}</Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.row}>
        <View>
          <Text style={styles.title}>Adjustments</Text>
          <Text style={styles.subtitle}>reimbursement + Deductions</Text>
        </View>
        <Text style={styles.negativeAmount}>{activity.adjustments}</Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.totalRow}>
        <Text style={styles.totalTitle}>Total Credited To Earnings</Text>
        <Text style={styles.positiveAmount}>{activity.totalCredited}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: EARNINGS_COLORS.white,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: EARNINGS_COLORS.border,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  title: {
    fontSize: 14.5,
    fontWeight: '600',
    color: EARNINGS_COLORS.textPrimary,
    marginBottom: 3,
  },
  subtitle: {
    fontSize: 12,
    color: EARNINGS_COLORS.textSecondary,
  },
  positiveAmount: {
    fontSize: 14.5,
    fontWeight: '600',
    color: EARNINGS_COLORS.paidText,
  },
  negativeAmount: {
    fontSize: 14.5,
    fontWeight: '600',
    color: EARNINGS_COLORS.negativeRed,
  },
  divider: {
    height: 1,
    backgroundColor: '#F0F0F0',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    paddingBottom: 4,
  },
  totalTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: EARNINGS_COLORS.textPrimary,
  },
});

export default EarningsBreakdown;
