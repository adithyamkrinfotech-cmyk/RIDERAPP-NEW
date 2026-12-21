import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ROUTES } from '../../../navigation/navigationConfig';
import { DELIVERY_COLORS, DELIVERY_MOCK } from '../services/deliveryService';
import EarningsSummary from '../../dashboard/components/EarningsSummary';
import { CoralCheckCircle, ForwardChevron } from '../components/OrderSummary';

const DeliveryCompleteScreen = ({ navigation, route }) => {
  const deliveredTime =
    route?.params?.deliveredTime || DELIVERY_MOCK.deliveredTime;
  const { pay, todayStats, orderNumber } = DELIVERY_MOCK;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={DELIVERY_COLORS.peachBg}
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Success Checkmark Halo */}
        <View style={styles.haloOuter}>
          <CoralCheckCircle size={74} checked />
        </View>

        <Text style={styles.title}>Delivery Complete</Text>
        <Text style={styles.subtitle}>
          Order {orderNumber} • Delivered {deliveredTime}
        </Text>

        {/* Pay Summary Card */}
        <EarningsSummary
          basePay={pay.basePay}
          peakPay={pay.peakPay}
          customerTip={pay.customerTip}
          total={pay.total}
          footerNote="Pay is added to your balance and will be included in the next payout."
          style={styles.payCard}
        />

        {/* Today's Stats Row */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Today</Text>
            <Text style={styles.statValue}>{todayStats.todayEarnings}</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Deliveries</Text>
            <Text style={styles.statValue}>{todayStats.deliveries}</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Online</Text>
            <Text style={styles.statValue}>{todayStats.onlineTime}</Text>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Action Buttons */}
      <View style={styles.bottomActions}>
        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={() =>
            navigation.navigate(ROUTES.NEW_DELIVERY_OFFER, { mode: 'single' })
          }
          activeOpacity={0.85}>
          <Text style={styles.primaryBtnText}>Find next order</Text>
          <View style={styles.chevronGap}>
            <ForwardChevron color={DELIVERY_COLORS.white} size={8} />
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryBtn}
          onPress={() =>
            navigation.navigate(ROUTES.MAIN_TABS, { screen: ROUTES.EARNINGS })
          }
          activeOpacity={0.8}>
          <Text style={styles.secondaryBtnText}>View earnings</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: DELIVERY_COLORS.peachBg,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 28,
    paddingBottom: 20,
    alignItems: 'center',
  },
  haloOuter: {
    width: 108,
    height: 108,
    borderRadius: 54,
    backgroundColor: '#FAD3C8',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: DELIVERY_COLORS.textPrimary,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '500',
    color: DELIVERY_COLORS.coral,
    marginBottom: 22,
  },
  payCard: {
    width: '100%',
    marginBottom: 18,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    width: '100%',
  },
  statCard: {
    flex: 1,
    backgroundColor: DELIVERY_COLORS.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: DELIVERY_COLORS.cardBorder,
    paddingVertical: 14,
    paddingHorizontal: 12,
  },
  statLabel: {
    fontSize: 13,
    color: DELIVERY_COLORS.textPrimary,
    marginBottom: 6,
  },
  statValue: {
    fontSize: 17,
    fontWeight: '800',
    color: DELIVERY_COLORS.textPrimary,
  },
  bottomActions: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    gap: 12,
  },
  primaryBtn: {
    height: 50,
    borderRadius: 12,
    backgroundColor: DELIVERY_COLORS.coral,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: DELIVERY_COLORS.white,
  },
  chevronGap: {
    marginLeft: 10,
  },
  secondaryBtn: {
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: DELIVERY_COLORS.coralSoft,
    backgroundColor: DELIVERY_COLORS.peachBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryBtnText: {
    fontSize: 15,
    fontWeight: '600',
    color: DELIVERY_COLORS.textPrimary,
  },
});

export default DeliveryCompleteScreen;
