import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StatusBar,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  EARNINGS_COLORS,
  PAYMENT_SUMMARY_MOCK,
  PAYMENT_TRANSACTIONS_MOCK,
} from '../services/earningsService';
import PaymentCard from '../components/PaymentCard';

const STATUS_OPTIONS = ['All Status', 'Paid', 'Processing', 'Failed'];
const RANGE_OPTIONS = ['Last 30 days', 'Last 7 days', 'Last 90 days'];

const SUMMARY_CARD_STYLES = {
  paid: {
    bg: EARNINGS_COLORS.paidBg,
    border: '#6EE7B7',
    label: EARNINGS_COLORS.paidText,
  },
  processing: {
    bg: EARNINGS_COLORS.processingBg,
    border: '#FCD34D',
    label: EARNINGS_COLORS.processingText,
  },
  failed: {
    bg: EARNINGS_COLORS.failedBg,
    border: '#F9A8D4',
    label: EARNINGS_COLORS.failedText,
  },
};

const PaymentHistoryScreen = ({ navigation }) => {
  const [selectedRange, setSelectedRange] = useState('Last 30 days');
  const [selectedStatus, setSelectedStatus] = useState('All Status');

  const cycleRange = () => {
    const idx = RANGE_OPTIONS.indexOf(selectedRange);
    setSelectedRange(RANGE_OPTIONS[(idx + 1) % RANGE_OPTIONS.length]);
  };

  const cycleStatus = () => {
    const idx = STATUS_OPTIONS.indexOf(selectedStatus);
    setSelectedStatus(STATUS_OPTIONS[(idx + 1) % STATUS_OPTIONS.length]);
  };

  const filteredTransactions =
    selectedStatus === 'All Status'
      ? PAYMENT_TRANSACTIONS_MOCK
      : PAYMENT_TRANSACTIONS_MOCK.filter(t => t.status === selectedStatus);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" backgroundColor={EARNINGS_COLORS.bg} />

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
          activeOpacity={0.75}>
          <View style={styles.backChevron} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Payment History</Text>
      </View>

      <FlatList
        data={filteredTransactions}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View>
            {/* Three Summary Cards */}
            <View style={styles.summaryRow}>
              {PAYMENT_SUMMARY_MOCK.map(card => {
                const theme = SUMMARY_CARD_STYLES[card.type];
                return (
                  <View
                    key={card.key}
                    style={[
                      styles.summaryCard,
                      {
                        backgroundColor: theme.bg,
                        borderColor: theme.border,
                      },
                    ]}>
                    <Text style={[styles.summaryTitle, { color: theme.label }]}>
                      {card.key}
                    </Text>
                    <Text style={styles.summaryAmount}>{card.amount}</Text>
                    <Text style={styles.summaryCount}>{card.count}</Text>
                  </View>
                );
              })}
            </View>

            {/* Filter Dropdowns */}
            <View style={styles.filterRow}>
              <TouchableOpacity
                style={styles.dropdownPill}
                onPress={cycleRange}
                activeOpacity={0.8}>
                <View style={styles.calendarIcon}>
                  <View style={styles.calTop} />
                </View>
                <Text style={styles.dropdownText}>{selectedRange}</Text>
                <View style={styles.downChevron} />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.dropdownPill}
                onPress={cycleStatus}
                activeOpacity={0.8}>
                <View style={styles.filterLines}>
                  <View style={styles.fLine1} />
                  <View style={styles.fLine2} />
                  <View style={styles.fLine3} />
                </View>
                <Text style={styles.dropdownText}>{selectedStatus}</Text>
                <View style={styles.downChevron} />
              </TouchableOpacity>
            </View>
          </View>
        }
        renderItem={({ item }) => <PaymentCard item={item} />}
      />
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
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  summaryRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 14,
  },
  summaryCard: {
    flex: 1,
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
  },
  summaryTitle: {
    fontSize: 12.5,
    fontWeight: '600',
    marginBottom: 6,
  },
  summaryAmount: {
    fontSize: 16,
    fontWeight: '700',
    color: EARNINGS_COLORS.textPrimary,
    marginBottom: 10,
  },
  summaryCount: {
    fontSize: 11,
    color: EARNINGS_COLORS.textSecondary,
  },
  filterRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },
  dropdownPill: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFF7F3',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E5DDD8',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  calendarIcon: {
    width: 14,
    height: 13,
    borderRadius: 2,
    borderWidth: 1.5,
    borderColor: EARNINGS_COLORS.textPrimary,
    overflow: 'hidden',
  },
  calTop: {
    height: 4,
    backgroundColor: EARNINGS_COLORS.textPrimary,
  },
  filterLines: {
    alignItems: 'center',
    gap: 2,
  },
  fLine1: {
    width: 14,
    height: 1.6,
    backgroundColor: EARNINGS_COLORS.textPrimary,
  },
  fLine2: {
    width: 10,
    height: 1.6,
    backgroundColor: EARNINGS_COLORS.textPrimary,
  },
  fLine3: {
    width: 6,
    height: 1.6,
    backgroundColor: EARNINGS_COLORS.textPrimary,
  },
  dropdownText: {
    fontSize: 13,
    fontWeight: '500',
    color: EARNINGS_COLORS.textPrimary,
  },
  downChevron: {
    width: 7,
    height: 7,
    borderRightWidth: 1.6,
    borderBottomWidth: 1.6,
    borderColor: EARNINGS_COLORS.textPrimary,
    transform: [{ rotate: '45deg' }, { translateY: -2 }],
  },
});

export default PaymentHistoryScreen;
