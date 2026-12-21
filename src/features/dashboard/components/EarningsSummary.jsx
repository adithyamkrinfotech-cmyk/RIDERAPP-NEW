import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { DELIVERY_COLORS } from '../../delivery/services/deliveryService';

const EarningsSummary = ({
  basePay = 3.25,
  peakPay = 1.5,
  customerTip = 5.0,
  total = 9.75,
  footerNote,
  infoBannerText,
  style,
}) => {
  return (
    <View style={[styles.card, style]}>
      <Text style={styles.sectionTitle}>YOUR PAY</Text>

      <View style={styles.row}>
        <Text style={styles.label}>Base Pay</Text>
        <Text style={styles.value}>${basePay.toFixed(2)}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Peak Pay</Text>
        <Text style={styles.value}>${peakPay.toFixed(2)}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Customer Tip</Text>
        <Text style={styles.value}>${customerTip.toFixed(2)}</Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>Total</Text>
        <Text style={styles.totalValue}>${total.toFixed(2)}</Text>
      </View>

      {infoBannerText ? (
        <View style={styles.infoBanner}>
          <View style={styles.infoIconCircle}>
            <Text style={styles.infoIconText}>i</Text>
          </View>
          <Text style={styles.infoBannerText}>{infoBannerText}</Text>
        </View>
      ) : null}

      {footerNote ? <Text style={styles.footerNote}>{footerNote}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: DELIVERY_COLORS.white,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: DELIVERY_COLORS.cardBorder,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: DELIVERY_COLORS.textSecondary,
    letterSpacing: 0.5,
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    color: DELIVERY_COLORS.textPrimary,
  },
  value: {
    fontSize: 14,
    color: DELIVERY_COLORS.textPrimary,
    fontWeight: '500',
  },
  divider: {
    height: 1.5,
    backgroundColor: DELIVERY_COLORS.coral,
    marginVertical: 10,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: DELIVERY_COLORS.coral,
  },
  totalValue: {
    fontSize: 16,
    fontWeight: '700',
    color: DELIVERY_COLORS.coral,
  },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: DELIVERY_COLORS.mintBg,
    borderRadius: 10,
    padding: 12,
    marginTop: 14,
  },
  infoIconCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 1.5,
    borderColor: DELIVERY_COLORS.mintText,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    marginTop: 1,
  },
  infoIconText: {
    fontSize: 11,
    fontWeight: '700',
    color: DELIVERY_COLORS.mintText,
  },
  infoBannerText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 18,
    color: DELIVERY_COLORS.mintText,
    fontWeight: '500',
  },
  footerNote: {
    marginTop: 12,
    fontSize: 12,
    lineHeight: 17,
    color: DELIVERY_COLORS.textSecondary,
  },
});

export default EarningsSummary;
