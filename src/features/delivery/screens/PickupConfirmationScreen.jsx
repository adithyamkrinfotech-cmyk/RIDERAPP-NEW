import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ROUTES } from '../../../navigation/navigationConfig';
import {
  DELIVERY_COLORS,
  DELIVERY_MOCK,
  confirmPickup,
} from '../services/deliveryService';
import DeliveryProgress, { MockMapView } from '../components/DeliveryProgress';
import OrderSummary, { ForwardChevron } from '../components/OrderSummary';

const PickedUpIllustration = () => (
  <Image
    source={require('../../../assets/module2/order-picked-up.png')}
    style={styles.illuCircle}
    resizeMode="contain"
    accessibilityLabel="Order picked up"
  />
);

const PickupConfirmationScreen = ({ navigation, route }) => {
  const [items, setItems] = useState(DELIVERY_MOCK.items);
  const [isPickedUp, setIsPickedUp] = useState(
    Boolean(route?.params?.confirmed),
  );

  useEffect(() => {
    if (route?.params?.confirmed !== undefined) {
      setIsPickedUp(Boolean(route.params.confirmed));
    }
  }, [route?.params?.confirmed]);

  const selectedCount = items.filter(i => i.checked).length;
  const allSelected = selectedCount === items.length;

  const toggleItem = id => {
    setItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, checked: !item.checked } : item,
      ),
    );
  };

  const handleConfirmPickup = async () => {
    if (!allSelected) {
      return;
    }
    await confirmPickup(DELIVERY_MOCK.orderNumber);
    setIsPickedUp(true);
  };

  if (isPickedUp) {
    /* SCREEN 07 – ORDER PICKED UP! */
    return (
      <SafeAreaView style={styles.pickedUpSafeArea} edges={['top', 'bottom']}>
        <StatusBar
          barStyle="dark-content"
          backgroundColor={DELIVERY_COLORS.peachBg}
        />

        <View style={styles.pickedUpContainer}>
          <View style={styles.pickedUpCenter}>
            <PickedUpIllustration />
            <Text style={styles.pickedUpTitle}>Order picked up!</Text>
            <Text style={styles.pickedUpSub}>Head to customer now.</Text>

            <OrderSummary
              restaurantName={DELIVERY_MOCK.restaurantName}
              subtitle={`${DELIVERY_MOCK.pickupDistance} • ${DELIVERY_MOCK.pickupEstAfter}`}
              orderNumber={DELIVERY_MOCK.orderNumber}
              style={styles.pickedUpCard}
            />
          </View>

          <TouchableOpacity
            style={styles.continueBtn}
            onPress={() =>
              navigation.navigate(ROUTES.DROP_OFF, { mode: 'navigate' })
            }
            activeOpacity={0.85}
          >
            <Text style={styles.continueBtnText}>Continue to Delivery</Text>
            <View style={styles.chevronGap}>
              <ForwardChevron color={DELIVERY_COLORS.white} size={8} />
            </View>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  /* SCREEN 06 – RESTAURANT PICKUP DETAILS */
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={DELIVERY_COLORS.mapBg}
      />

      <View style={styles.topMapSnippet}>
        <MockMapView style={StyleSheet.absoluteFill} />
      </View>

      <View style={styles.sheet}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.sheetContent}
        >
          <DeliveryProgress
            stepLabel={DELIVERY_MOCK.pickupStepLabel}
            etaText={DELIVERY_MOCK.pickupEta}
            distanceText={DELIVERY_MOCK.pickupDistance}
          />

          <Text style={styles.restaurantTitle}>
            {DELIVERY_MOCK.restaurantName}
          </Text>
          <Text style={styles.staffHint}>Show this to the staff</Text>

          {/* Coral Order Banner */}
          <View style={styles.orderBanner}>
            <View>
              <Text style={styles.bannerLabel}>Order</Text>
              <Text style={styles.bannerOrderNum}>
                {DELIVERY_MOCK.orderNumber}
              </Text>
            </View>
            <View style={styles.bannerRight}>
              <Text style={styles.bannerLabel}>Customer</Text>
              <Text style={styles.bannerCustomer}>
                {DELIVERY_MOCK.customerName}
              </Text>
            </View>
          </View>

          <Text style={styles.checklistTitle}>
            Check items before you leave <Text style={styles.coralDot}>•</Text>{' '}
            {selectedCount} of {items.length} selected
          </Text>

          {items.map(item => (
            <TouchableOpacity
              key={item.id}
              style={styles.itemRow}
              onPress={() => toggleItem(item.id)}
              activeOpacity={0.75}
            >
              <View style={styles.itemLeft}>
                <View style={styles.vegSquare}>
                  <View style={styles.vegDot} />
                </View>
                <Text
                  style={[
                    styles.itemName,
                    !item.checked && styles.itemNameUnchecked,
                  ]}
                >
                  {item.name}
                </Text>
              </View>

              <View
                style={[
                  styles.radioCircle,
                  item.checked ? styles.radioChecked : styles.radioUnchecked,
                ]}
              >
                {item.checked ? <View style={styles.radioInnerDot} /> : null}
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <TouchableOpacity
          style={[
            styles.confirmBtn,
            allSelected ? styles.confirmBtnActive : styles.confirmBtnDisabled,
          ]}
          onPress={handleConfirmPickup}
          disabled={!allSelected}
          activeOpacity={0.85}
        >
          <Text
            style={[
              styles.confirmBtnText,
              allSelected
                ? styles.confirmBtnTextActive
                : styles.confirmBtnTextDisabled,
            ]}
          >
            {allSelected ? 'Confirm Pickup' : 'Check all items to continue'}
          </Text>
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
  topMapSnippet: {
    height: 155,
  },
  sheet: {
    flex: 1,
    backgroundColor: DELIVERY_COLORS.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -20,
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 16,
  },
  sheetContent: {
    paddingBottom: 14,
  },
  restaurantTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: DELIVERY_COLORS.textPrimary,
    marginTop: 14,
  },
  staffHint: {
    fontSize: 14,
    color: DELIVERY_COLORS.textPrimary,
    marginTop: 4,
    marginBottom: 14,
  },
  orderBanner: {
    backgroundColor: DELIVERY_COLORS.coral,
    borderRadius: 14,
    paddingHorizontal: 18,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  bannerLabel: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: 4,
  },
  bannerOrderNum: {
    fontSize: 26,
    fontWeight: '800',
    color: DELIVERY_COLORS.white,
  },
  bannerRight: {
    alignItems: 'flex-end',
  },
  bannerCustomer: {
    fontSize: 18,
    fontWeight: '700',
    color: DELIVERY_COLORS.white,
  },
  checklistTitle: {
    fontSize: 13.5,
    fontWeight: '600',
    color: DELIVERY_COLORS.textPrimary,
    marginBottom: 14,
  },
  coralDot: {
    color: DELIVERY_COLORS.coral,
    fontWeight: '700',
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 11,
  },
  itemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  vegSquare: {
    width: 14,
    height: 14,
    borderRadius: 3,
    borderWidth: 1.5,
    borderColor: DELIVERY_COLORS.greenOnline,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  vegDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: DELIVERY_COLORS.greenOnline,
  },
  itemName: {
    fontSize: 14,
    fontWeight: '500',
    color: DELIVERY_COLORS.textPrimary,
  },
  itemNameUnchecked: {
    color: DELIVERY_COLORS.textSecondary,
  },
  radioCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioChecked: {
    backgroundColor: DELIVERY_COLORS.coral,
  },
  radioUnchecked: {
    borderWidth: 1.5,
    borderColor: '#C5C9D0',
    backgroundColor: DELIVERY_COLORS.white,
  },
  radioInnerDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: DELIVERY_COLORS.white,
  },
  confirmBtn: {
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmBtnDisabled: {
    backgroundColor: DELIVERY_COLORS.disabledBg,
  },
  confirmBtnActive: {
    backgroundColor: DELIVERY_COLORS.coral,
  },
  confirmBtnText: {
    fontSize: 14.5,
    fontWeight: '600',
  },
  confirmBtnTextDisabled: {
    color: DELIVERY_COLORS.textPrimary,
  },
  confirmBtnTextActive: {
    color: DELIVERY_COLORS.white,
    fontWeight: '700',
  },

  /* Screen 07 styles */
  pickedUpSafeArea: {
    flex: 1,
    backgroundColor: DELIVERY_COLORS.peachBg,
  },
  pickedUpContainer: {
    flex: 1,
    paddingHorizontal: 18,
    paddingBottom: 24,
    justifyContent: 'space-between',
  },
  pickedUpCenter: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pickedUpImage: {
    width: 220,
    height: 220,
    marginBottom: 20,
  },
  illuCircle: {
    width: 205,
    height: 205,
    marginBottom: 24,
  },
  pickedUpTitle: {
    fontSize: 30,
    fontWeight: '800',
    color: DELIVERY_COLORS.textPrimary,
    marginBottom: 8,
  },
  pickedUpSub: {
    fontSize: 15,
    color: DELIVERY_COLORS.textPrimary,
    marginBottom: 24,
  },
  pickedUpCard: {
    marginTop: 4,
  },
  continueBtn: {
    height: 50,
    borderRadius: 12,
    backgroundColor: DELIVERY_COLORS.coral,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  continueBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: DELIVERY_COLORS.white,
  },
  chevronGap: {
    marginLeft: 10,
  },
});

export default PickupConfirmationScreen;
