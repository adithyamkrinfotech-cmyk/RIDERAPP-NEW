import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { EARNINGS_COLORS, EARNINGS_MOCK } from '../services/earningsService';
import EarningsChart from '../components/EarningsChart';
import EarningsBreakdown from '../components/EarningsBreakdown';

const BackArrow = () => <View style={styles.backChevron} />;

const BankIcon = () => (
  <View style={styles.bankCircle}>
    <View style={styles.bankRoof} />
    <View style={styles.bankPillars}>
      <View style={styles.bankPillar} />
      <View style={styles.bankPillar} />
      <View style={styles.bankPillar} />
    </View>
    <View style={styles.bankBase} />
  </View>
);

const EarningsScreen = ({ navigation }) => {
  const [selectedFilter, setSelectedFilter] = useState('Past Week');

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" backgroundColor={EARNINGS_COLORS.bg} />

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
          activeOpacity={0.75}>
          <BackArrow />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Earnings</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Balance & Total Earned */}
        <View style={styles.topStatsRow}>
          <View>
            <Text style={styles.statLabel}>Balance</Text>
            <Text style={styles.statValue}>{EARNINGS_MOCK.balance}</Text>
          </View>
          <View style={styles.statRight}>
            <Text style={styles.statLabel}>Total Earned</Text>
            <Text style={styles.statValue}>{EARNINGS_MOCK.totalEarned}</Text>
          </View>
        </View>

        {/* Chart Card */}
        <EarningsChart
          filters={EARNINGS_MOCK.filters}
          selectedFilter={selectedFilter}
          onSelectFilter={setSelectedFilter}
          points={EARNINGS_MOCK.chartPoints}
        />

        {/* Next Payout Card */}
        <View style={styles.payoutCard}>
          <BankIcon />
          <View style={styles.payoutInfo}>
            <Text style={styles.payoutTitle}>Next Payout</Text>
            <Text style={styles.payoutDate}>{EARNINGS_MOCK.nextPayout.date}</Text>
            <Text style={styles.payoutMeta}>
              Amount: {EARNINGS_MOCK.nextPayout.amount}
            </Text>
            <Text style={styles.payoutMeta}>
              Bank: {EARNINGS_MOCK.nextPayout.bank}
            </Text>
          </View>
        </View>

        {/* Recent Activity Header */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          <View style={styles.sectionLine} />
          <TouchableOpacity
            style={styles.historyBtn}
            onPress={() => navigation.navigate('PaymentHistory')}
            activeOpacity={0.85}>
            <Text style={styles.historyBtnText}>View Payment History</Text>
          </TouchableOpacity>
        </View>

        {/* Breakdown Card */}
        <EarningsBreakdown activity={EARNINGS_MOCK.recentActivity} />

        {/* Bank Details Section */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Bank Details</Text>
          <View style={styles.sectionLine} />
        </View>

        <View style={styles.bankCard}>
          <BankIcon />
          <View style={styles.bankInfo}>
            <Text style={styles.bankLabel}>Bank Account</Text>
            <Text style={styles.bankNumber}>
              {EARNINGS_MOCK.bankDetails.bankName}
            </Text>
          </View>
          <View style={styles.verifiedBadge}>
            <Text style={styles.verifiedText}>
              {EARNINGS_MOCK.bankDetails.status}
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: EARNINGS_COLORS.bg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backBtn: {
    padding: 6,
    marginRight: 8,
  },
  backChevron: {
    width: 10,
    height: 10,
    borderLeftWidth: 2,
    borderBottomWidth: 2,
    borderColor: EARNINGS_COLORS.textPrimary,
    transform: [{ rotate: '45deg' }],
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: EARNINGS_COLORS.textPrimary,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
    gap: 14,
  },
  topStatsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 2,
  },
  statRight: {
    alignItems: 'flex-end',
  },
  statLabel: {
    fontSize: 12.5,
    color: EARNINGS_COLORS.textSecondary,
    marginBottom: 2,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    color: EARNINGS_COLORS.textPrimary,
  },
  payoutCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: EARNINGS_COLORS.white,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: EARNINGS_COLORS.border,
  },
  bankCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#EEF0F3',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bankRoof: {
    width: 0,
    height: 0,
    borderLeftWidth: 11,
    borderRightWidth: 11,
    borderBottomWidth: 7,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: '#2563EB',
    marginBottom: 2,
  },
  bankPillars: {
    flexDirection: 'row',
    gap: 3,
  },
  bankPillar: {
    width: 3,
    height: 9,
    backgroundColor: '#2563EB',
  },
  bankBase: {
    width: 20,
    height: 2.5,
    backgroundColor: '#2563EB',
    marginTop: 2,
  },
  payoutInfo: {
    marginLeft: 14,
    flex: 1,
  },
  payoutTitle: {
    fontSize: 14,
    color: EARNINGS_COLORS.textPrimary,
    marginBottom: 3,
  },
  payoutDate: {
    fontSize: 14.5,
    fontWeight: '700',
    color: EARNINGS_COLORS.textPrimary,
    marginBottom: 3,
  },
  payoutMeta: {
    fontSize: 13,
    color: EARNINGS_COLORS.textPrimary,
    marginTop: 2,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 15.5,
    fontWeight: '600',
    color: EARNINGS_COLORS.textPrimary,
  },
  sectionLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E5DFDA',
    marginHorizontal: 10,
  },
  historyBtn: {
    backgroundColor: EARNINGS_COLORS.coral,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  historyBtnText: {
    color: EARNINGS_COLORS.white,
    fontSize: 12,
    fontWeight: '600',
  },
  bankCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: EARNINGS_COLORS.white,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: EARNINGS_COLORS.border,
  },
  bankInfo: {
    flex: 1,
    marginLeft: 14,
  },
  bankLabel: {
    fontSize: 12.5,
    color: EARNINGS_COLORS.textSecondary,
    marginBottom: 3,
  },
  bankNumber: {
    fontSize: 15,
    color: EARNINGS_COLORS.textPrimary,
    fontWeight: '500',
  },
  verifiedBadge: {
    backgroundColor: EARNINGS_COLORS.paidBg,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
  },
  verifiedText: {
    fontSize: 12,
    fontWeight: '600',
    color: EARNINGS_COLORS.paidText,
  },
});

export default EarningsScreen;
