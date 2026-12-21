import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StatusBar,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ROUTES } from '../../../navigation/navigationConfig';
import {
  DELIVERY_COLORS,
  DELIVERY_MOCK,
  completeDelivery,
} from '../services/deliveryService';
import DeliveryProgress, { MockMapView } from '../components/DeliveryProgress';
import CustomerDetails from '../components/CustomerDetails';
import { CoralCheckCircle } from '../components/OrderSummary';

const DropOffScreen = ({ navigation, route }) => {
  const isConfirmMode = route?.params?.mode === 'confirm';
  const proofMethod = route?.params?.proofMethod || 'photo';
  const proofTime = route?.params?.proofTime || DELIVERY_MOCK.deliveredTime;

  const [callBanner, setCallBanner] = useState('');
  const [checklist, setChecklist] = useState({
    proof: true,
    instruction: true,
    items: true,
  });

  const proofTitleMap = {
    photo: 'Photo Captured',
    otp: 'OTP Verified',
    signature: 'Signature Captured',
  };

  const toggleCheck = key => {
    setChecklist(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleCompleteDelivery = async () => {
    await completeDelivery(DELIVERY_MOCK.orderNumber);
    navigation.navigate(ROUTES.DELIVERY_COMPLETE, {
      deliveredTime: proofTime,
    });
  };

  if (isConfirmMode) {
    /* SCREEN 14 – CONFIRM DROP-OFF */
    return (
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <StatusBar
          barStyle="dark-content"
          backgroundColor={DELIVERY_COLORS.mapBg}
        />

        <View style={styles.confirmMapSnippet}>
          <MockMapView style={StyleSheet.absoluteFill} />
        </View>

        <View style={styles.confirmSheet}>
          <View>
            <DeliveryProgress stepLabel={DELIVERY_MOCK.dropOffStepLabel} />

            <Text style={styles.confirmTitle}>Confirm drop off</Text>
            <Text style={styles.confirmSub}>
              {DELIVERY_MOCK.customerName} <Text style={styles.coralDot}>•</Text>{' '}
              418 Elizabeth St., Apt 3B
            </Text>

            <View style={styles.checklistCard}>
              <TouchableOpacity
                style={styles.checkRow}
                onPress={() => toggleCheck('proof')}
                activeOpacity={0.75}>
                <CoralCheckCircle size={30} checked={checklist.proof} />
                <View style={styles.checkTextCol}>
                  <Text style={styles.checkTitle}>
                    {proofTitleMap[proofMethod] || 'Photo Captured'}
                  </Text>
                  <Text style={styles.checkSub}>
                    Required for this order <Text style={styles.coralDot}>•</Text>{' '}
                    {proofTime}
                  </Text>
                </View>
              </TouchableOpacity>

              <View style={styles.rowDivider} />

              <TouchableOpacity
                style={styles.checkRow}
                onPress={() => toggleCheck('instruction')}
                activeOpacity={0.75}>
                <CoralCheckCircle size={30} checked={checklist.instruction} />
                <View style={styles.checkTextCol}>
                  <Text style={styles.checkTitle}>Left at door, as required</Text>
                </View>
              </TouchableOpacity>

              <View style={styles.rowDivider} />

              <TouchableOpacity
                style={styles.checkRow}
                onPress={() => toggleCheck('items')}
                activeOpacity={0.75}>
                <CoralCheckCircle size={30} checked={checklist.items} />
                <View style={styles.checkTextCol}>
                  <Text style={styles.checkTitle}>
                    3 Items <Text style={styles.coralDot}>•</Text> 1 bag
                  </Text>
                </View>
              </TouchableOpacity>
            </View>

            <Text style={styles.notifyNote}>
              Jordan will get the delivered notification.
            </Text>
          </View>

          <TouchableOpacity
            style={styles.primaryBtn}
            onPress={handleCompleteDelivery}
            activeOpacity={0.85}>
            <Text style={styles.primaryBtnText}>Complete Delivery</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  /* SCREEN 08 – NAVIGATION TO CUSTOMER */
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={DELIVERY_COLORS.mapBg}
      />

      <View style={styles.mapSection}>
        <MockMapView
          style={StyleSheet.absoluteFill}
          showRoute
          showDestinationPin
        />
      </View>

      <View style={styles.navSheet}>
        <DeliveryProgress
          stepLabel={DELIVERY_MOCK.dropOffStepLabel}
          etaText={DELIVERY_MOCK.dropOffEta}
          distanceText={DELIVERY_MOCK.dropOffDistance}
        />

        <CustomerDetails
          name={DELIVERY_MOCK.customerName}
          address={DELIVERY_MOCK.customerAddress}
          onCallPress={() => setCallBanner('Calling Jordan M....')}
          style={styles.customerBlock}
        />

        {callBanner ? (
          <Text style={styles.callBanner}>{callBanner}</Text>
        ) : null}

        <View style={styles.instructionsCard}>
          <View style={styles.badgesRow}>
            {DELIVERY_MOCK.preferences.map(pref => (
              <View key={pref} style={styles.prefPill}>
                <Text style={styles.prefPillText}>{pref}</Text>
              </View>
            ))}
          </View>

          <Text style={styles.shortNote}>{DELIVERY_MOCK.shortNote}</Text>

          <TouchableOpacity
            onPress={() => navigation.navigate(ROUTES.DELIVERY_INSTRUCTIONS)}
            activeOpacity={0.75}>
            <Text style={styles.readFullText}>Read full instructions</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={() =>
            navigation.navigate(ROUTES.PROOF_OF_DELIVERY, { step: 'select' })
          }
          activeOpacity={0.85}>
          <Text style={styles.primaryBtnText}>Mark as Delivered</Text>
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
  mapSection: {
    flex: 1,
  },
  navSheet: {
    backgroundColor: DELIVERY_COLORS.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 16,
    marginTop: -18,
    elevation: 8,
  },
  customerBlock: {
    marginTop: 14,
    marginBottom: 12,
  },
  callBanner: {
    fontSize: 12,
    color: DELIVERY_COLORS.coral,
    fontWeight: '600',
    marginBottom: 8,
  },
  instructionsCard: {
    backgroundColor: '#F1F2F4',
    borderRadius: 14,
    padding: 14,
    marginBottom: 16,
  },
  badgesRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 10,
  },
  prefPill: {
    backgroundColor: DELIVERY_COLORS.coral,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 14,
  },
  prefPillText: {
    fontSize: 12,
    fontWeight: '600',
    color: DELIVERY_COLORS.white,
  },
  shortNote: {
    fontSize: 13.5,
    lineHeight: 19,
    color: DELIVERY_COLORS.textPrimary,
    marginBottom: 10,
  },
  readFullText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: DELIVERY_COLORS.coral,
  },
  primaryBtn: {
    height: 48,
    borderRadius: 12,
    backgroundColor: DELIVERY_COLORS.coral,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: DELIVERY_COLORS.white,
  },

  /* Screen 14 styles */
  confirmMapSnippet: {
    flex: 0.72,
  },
  confirmSheet: {
    flex: 1.28,
    backgroundColor: DELIVERY_COLORS.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -20,
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 16,
    justifyContent: 'space-between',
  },
  confirmTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: DELIVERY_COLORS.textPrimary,
    marginTop: 16,
  },
  confirmSub: {
    fontSize: 13.5,
    color: DELIVERY_COLORS.textSecondary,
    marginTop: 4,
    marginBottom: 18,
  },
  coralDot: {
    color: DELIVERY_COLORS.coral,
    fontWeight: '700',
  },
  checklistCard: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#D6D9DF',
    backgroundColor: DELIVERY_COLORS.white,
    paddingHorizontal: 14,
  },
  checkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  checkTextCol: {
    marginLeft: 14,
    flex: 1,
  },
  checkTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: DELIVERY_COLORS.textPrimary,
  },
  checkSub: {
    fontSize: 12.5,
    color: DELIVERY_COLORS.textSecondary,
    marginTop: 2,
  },
  rowDivider: {
    height: 1,
    backgroundColor: '#E5E7EB',
  },
  notifyNote: {
    fontSize: 13.5,
    color: DELIVERY_COLORS.textPrimary,
    marginTop: 18,
  },
});

export default DropOffScreen;
