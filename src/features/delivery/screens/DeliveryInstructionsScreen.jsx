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
import { DELIVERY_COLORS, DELIVERY_MOCK } from '../services/deliveryService';
import { MockMapView } from '../components/DeliveryProgress';

const DeliveryInstructionsScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={DELIVERY_COLORS.mapBg}
      />

      <View style={styles.topMap}>
        <MockMapView style={StyleSheet.absoluteFill} />
      </View>

      <View style={styles.sheet}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          <Text style={styles.title}>Delivery Instructions</Text>

          <Text style={styles.sectionLabel}>DROP OFF PREFERENCE</Text>
          <View style={styles.badgesRow}>
            {DELIVERY_MOCK.preferences.map(pref => (
              <View key={pref} style={styles.prefPill}>
                <Text style={styles.prefText}>{pref}</Text>
              </View>
            ))}
          </View>

          <Text style={styles.sectionLabel}>NOTE FROM JORDAN M.</Text>
          <Text style={styles.noteBody}>{DELIVERY_MOCK.fullNote}</Text>

          <View style={styles.infoTable}>
            <View style={styles.tableRow}>
              <Text style={styles.tableKey}>Address</Text>
              <Text style={styles.tableVal}>
                {DELIVERY_MOCK.customerStreet}
              </Text>
            </View>
            <View style={styles.tableDivider} />
            <View style={styles.tableRow}>
              <Text style={styles.tableKey}>Apt / Suite</Text>
              <Text style={styles.tableVal}>{DELIVERY_MOCK.customerApt}</Text>
            </View>
            <View style={styles.tableDivider} />
            <View style={styles.tableRow}>
              <Text style={styles.tableKey}>Gate Code</Text>
              <Text style={[styles.tableVal, styles.gateCodeVal]}>
                {DELIVERY_MOCK.gateCode}
              </Text>
            </View>
          </View>
        </ScrollView>

        <TouchableOpacity
          style={styles.gotItBtn}
          onPress={() => navigation.goBack()}
          activeOpacity={0.85}>
          <Text style={styles.gotItText}>Got it</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: DELIVERY_COLORS.white,
  },
  topMap: {
    flex: 0.78,
  },
  sheet: {
    flex: 1.22,
    backgroundColor: DELIVERY_COLORS.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -20,
    paddingHorizontal: 18,
    paddingTop: 22,
    paddingBottom: 16,
  },
  scrollContent: {
    paddingBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: DELIVERY_COLORS.textPrimary,
    marginBottom: 18,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: DELIVERY_COLORS.textPrimary,
    letterSpacing: 0.4,
    marginBottom: 10,
  },
  badgesRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 20,
  },
  prefPill: {
    backgroundColor: DELIVERY_COLORS.coral,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 14,
  },
  prefText: {
    fontSize: 12,
    fontWeight: '600',
    color: DELIVERY_COLORS.white,
  },
  noteBody: {
    fontSize: 14,
    lineHeight: 20,
    color: DELIVERY_COLORS.textPrimary,
    marginBottom: 20,
  },
  infoTable: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#C5C9D0',
    paddingHorizontal: 14,
  },
  tableRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 13,
  },
  tableKey: {
    fontSize: 14,
    color: DELIVERY_COLORS.textPrimary,
    fontWeight: '500',
  },
  tableVal: {
    fontSize: 14,
    color: DELIVERY_COLORS.textPrimary,
    fontWeight: '600',
  },
  gateCodeVal: {
    color: DELIVERY_COLORS.coral,
    fontWeight: '700',
  },
  tableDivider: {
    height: 1,
    backgroundColor: '#E5E7EB',
  },
  gotItBtn: {
    height: 48,
    borderRadius: 12,
    backgroundColor: DELIVERY_COLORS.coral,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gotItText: {
    fontSize: 15,
    fontWeight: '700',
    color: DELIVERY_COLORS.white,
  },
});

export default DeliveryInstructionsScreen;
