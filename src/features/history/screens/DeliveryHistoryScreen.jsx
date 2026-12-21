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
import { EARNINGS_COLORS } from '../../earnings/services/earningsService';
import { DELIVERY_HISTORY_MOCK } from '../services/historyService';
import DeliveryHistoryCard from '../components/DeliveryHistoryCard';

const RANGE_OPTIONS = ['Last 30 days', 'Last 7 days', 'Last 90 days'];
const TYPE_OPTIONS = ['All Deliveries', 'Completed', 'Cancelled'];

const DeliveryHistoryScreen = ({ navigation }) => {
  const [selectedRange, setSelectedRange] = useState('Last 30 days');
  const [selectedType, setSelectedType] = useState('All Deliveries');

  const cycleRange = () => {
    const idx = RANGE_OPTIONS.indexOf(selectedRange);
    setSelectedRange(RANGE_OPTIONS[(idx + 1) % RANGE_OPTIONS.length]);
  };

  const cycleType = () => {
    const idx = TYPE_OPTIONS.indexOf(selectedType);
    setSelectedType(TYPE_OPTIONS[(idx + 1) % TYPE_OPTIONS.length]);
  };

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
        <Text style={styles.headerTitle}>Delivery History</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Filters */}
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
            onPress={cycleType}
            activeOpacity={0.8}>
            <View style={styles.filterLines}>
              <View style={styles.fLine1} />
              <View style={styles.fLine2} />
              <View style={styles.fLine3} />
            </View>
            <Text style={styles.dropdownText}>{selectedType}</Text>
            <View style={styles.downChevron} />
          </TouchableOpacity>
        </View>

        {/* Summary Cards */}
        <View style={styles.summaryRow}>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryLabel}>Total Deliveries</Text>
            <Text style={styles.summaryVal}>
              {DELIVERY_HISTORY_MOCK.totalDeliveries}
            </Text>
          </View>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryLabel}>Total Earnings</Text>
            <Text style={styles.summaryVal}>
              {DELIVERY_HISTORY_MOCK.totalEarnings}
            </Text>
          </View>
        </View>

        {/* Grouped Delivery Records */}
        {DELIVERY_HISTORY_MOCK.sections.map(section => (
          <View key={section.id} style={styles.sectionBlock}>
            <View style={styles.dateHeaderRow}>
              <Text style={styles.dateLabel}>{section.date}</Text>
              <View style={styles.dateLine} />
            </View>

            {section.items.map(item => (
              <DeliveryHistoryCard key={item.id} item={item} />
            ))}
          </View>
        ))}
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
  },
  filterRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 14,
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
  summaryRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 18,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: EARNINGS_COLORS.white,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: EARNINGS_COLORS.border,
  },
  summaryLabel: {
    fontSize: 12.5,
    color: EARNINGS_COLORS.textPrimary,
    marginBottom: 8,
  },
  summaryVal: {
    fontSize: 18,
    fontWeight: '700',
    color: EARNINGS_COLORS.textPrimary,
  },
  sectionBlock: {
    marginBottom: 8,
  },
  dateHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  dateLabel: {
    fontSize: 13,
    color: EARNINGS_COLORS.textSecondary,
    marginRight: 10,
  },
  dateLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E5DFDA',
  },
});

export default DeliveryHistoryScreen;
