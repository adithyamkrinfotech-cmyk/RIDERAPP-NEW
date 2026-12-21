import React, { useEffect, useState } from 'react';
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
import { DELIVERY_COLORS } from '../../delivery/services/deliveryService';
import { MockMapView } from '../../delivery/components/DeliveryProgress';
import OnlineToggle from '../components/OnlineToggle';
import DeliveryOfferCard, {
  RestaurantBadge,
} from '../components/DeliveryOfferCard';
import {
  DASHBOARD_MOCK,
  acceptDeliveryOffer,
  declineDeliveryOffer,
  updateOnlineStatus,
} from '../services/dashboardService';

const PowerIconButton = ({ onPress, filled = false }) => (
  <TouchableOpacity
    style={[styles.powerBtn, filled ? styles.powerBtnFilled : styles.powerBtnOutline]}
    onPress={onPress}
    activeOpacity={0.85}>
    <View
      style={[
        styles.powerRing,
        { borderColor: filled ? DELIVERY_COLORS.white : DELIVERY_COLORS.coral },
      ]}>
      <View
        style={[
          styles.powerStem,
          { backgroundColor: filled ? DELIVERY_COLORS.white : DELIVERY_COLORS.coral },
        ]}
      />
    </View>
  </TouchableOpacity>
);

const NewDeliveryOfferScreen = ({ navigation, route }) => {
  const initialMode = route?.params?.mode === 'multiple' ? 'multiple' : 'single';
  const [viewMode, setViewMode] = useState(initialMode);
  const [isOnline, setIsOnline] = useState(true);
  const [secondsLeft, setSecondsLeft] = useState(150);
  const [offers, setOffers] = useState(DASHBOARD_MOCK.multipleOffers);
  const [lastUpdatedLabel, setLastUpdatedLabel] = useState('Last Updated 2 min ago');

  useEffect(() => {
    if (route?.params?.mode) {
      setViewMode(route.params.mode);
    }
  }, [route?.params?.mode]);

  useEffect(() => {
    if (viewMode !== 'single' || secondsLeft <= 0) {
      return undefined;
    }
    const timer = setInterval(() => {
      setSecondsLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [viewMode, secondsLeft]);

  const formatCountdown = totalSec => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handleGoOffline = async () => {
    setIsOnline(false);
    await updateOnlineStatus(false);
    navigation.navigate(ROUTES.MAIN_TABS, { screen: ROUTES.DASHBOARD });
  };

  const handleAcceptPrimary = async () => {
    await acceptDeliveryOffer(DASHBOARD_MOCK.primaryOffer.id);
    navigation.navigate(ROUTES.PICKUP);
  };

  const handleDeclinePrimary = async () => {
    await declineDeliveryOffer(DASHBOARD_MOCK.primaryOffer.id);
    setViewMode('multiple');
  };

  const handleAcceptOffer = async offerId => {
    await acceptDeliveryOffer(offerId);
    navigation.navigate(ROUTES.PICKUP);
  };

  const handleDeclineOffer = async offerId => {
    await declineDeliveryOffer(offerId);
    setOffers(prev => prev.filter(item => item.id !== offerId));
  };

  const handleRefreshOffers = () => {
    setOffers(DASHBOARD_MOCK.multipleOffers);
    setLastUpdatedLabel('Last Updated just now');
  };

  const primary = DASHBOARD_MOCK.primaryOffer;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={DELIVERY_COLORS.peachHeader}
      />

      {/* Peach Top Header */}
      <View style={styles.topHeader}>
        <View>
          <Text style={styles.welcomeText}>Welcome Back,</Text>
          <Text style={styles.riderNameText}>{DASHBOARD_MOCK.riderName}</Text>
        </View>
        <TouchableOpacity
          style={styles.profileCircle}
          onPress={() => navigation.navigate(ROUTES.MAIN_TABS, { screen: ROUTES.PROFILE })}
          activeOpacity={0.85}>
          <View style={styles.profileHead} />
          <View style={styles.profileBody} />
        </TouchableOpacity>
      </View>

      {/* Main Map + Overlay Content */}
      <View style={styles.bodyContainer}>
        <MockMapView
          style={StyleSheet.absoluteFill}
          showHeatZones={viewMode === 'multiple'}
        />

        {/* Floating Map Controls */}
        <View style={styles.mapControlsRow}>
          <OnlineToggle isOnline={isOnline} onToggle={handleGoOffline} />
          <PowerIconButton
            onPress={handleGoOffline}
            filled={viewMode === 'multiple'}
          />
        </View>

        {viewMode === 'single' ? (
          /* SCREEN 02 – NEW DELIVERY OFFER */
          <View style={styles.singleBottomWrap}>
            <View style={styles.singleOfferCard}>
              <View style={styles.cardHeaderRow}>
                <Text style={styles.cardHeaderTitle}>New Delivery Offer</Text>
                <View style={styles.countdownBadge}>
                  <Text style={styles.countdownText}>
                    {formatCountdown(secondsLeft)}
                  </Text>
                </View>
              </View>

              <View style={styles.coralDivider} />

              <Text style={styles.amountText}>
                $ {primary.totalPay.toFixed(2)}
              </Text>
              <Text style={styles.tipText}>
                Includes ${primary.customerTip.toFixed(2)} tip
              </Text>

              <View style={styles.pillsRow}>
                <View style={styles.outlinePill}>
                  <Text style={styles.outlinePillText}>
                    {primary.totalDistance}
                  </Text>
                </View>
                <View style={styles.outlinePill}>
                  <Text style={styles.outlinePillText}>
                    {primary.totalDuration}
                  </Text>
                </View>
                <View style={styles.filledPill}>
                  <Text style={styles.filledPillText}>
                    {primary.paymentType}
                  </Text>
                </View>
              </View>

              {/* Pickup row */}
              <View style={styles.stopRow}>
                <RestaurantBadge brandType="starbucks" size={38} />
                <View style={styles.stopTextCol}>
                  <Text style={styles.stopTitle}>{primary.restaurantName}</Text>
                  <Text style={styles.stopSub}>
                    Pickup <Text style={styles.coralDotText}>•</Text>{' '}
                    {primary.pickupDistance}
                  </Text>
                </View>
              </View>

              {/* Drop-off row */}
              <View style={styles.stopRow}>
                <View style={styles.dropPinCircle}>
                  <View style={styles.dropPinInner} />
                </View>
                <View style={styles.stopTextCol}>
                  <Text style={styles.stopTitle}>{primary.customerName}</Text>
                  <Text style={styles.stopSub}>
                    Drop Off <Text style={styles.coralDotText}>•</Text>{' '}
                    {primary.dropOffDistance}
                  </Text>
                </View>
              </View>

              <TouchableOpacity
                style={styles.detailsLinkBtn}
                onPress={() =>
                  navigation.navigate(ROUTES.OFFER_DETAILS, { offer: primary })
                }
                activeOpacity={0.75}>
                <Text style={styles.detailsLinkText}>See full details</Text>
              </TouchableOpacity>

              <View style={styles.actionsRow}>
                <TouchableOpacity
                  style={styles.declineBtn}
                  onPress={handleDeclinePrimary}
                  activeOpacity={0.8}>
                  <Text style={styles.declineBtnText}>Decline</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.acceptBtn}
                  onPress={handleAcceptPrimary}
                  activeOpacity={0.8}>
                  <Text style={styles.acceptBtnText}>Accept</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Pagination dots (tap to switch between Screen 02 and Screen 03) */}
            <TouchableOpacity
              style={styles.paginationRow}
              onPress={() => setViewMode('multiple')}
              activeOpacity={0.8}>
              <View style={styles.dotInactive} />
              <View style={styles.dotInactive} />
              <View style={styles.dotActive} />
              <View style={styles.dotInactive} />
              <View style={styles.dotInactive} />
            </TouchableOpacity>
          </View>
        ) : (
          /* SCREEN 03 – MULTIPLE DELIVERY OFFERS */
          <View style={styles.multipleBottomWrap}>
            <View style={styles.mapToolsRow}>
              <View>
                <TouchableOpacity
                  style={styles.refreshBtn}
                  onPress={handleRefreshOffers}
                  activeOpacity={0.8}>
                  <Text style={styles.refreshSymbol}>↻</Text>
                </TouchableOpacity>
                <View style={styles.updatedPill}>
                  <Text style={styles.updatedText}>{lastUpdatedLabel}</Text>
                </View>
              </View>

              <TouchableOpacity
                style={styles.locateBtn}
                onPress={() => setViewMode('single')}
                activeOpacity={0.8}>
                <View style={styles.locateOuter}>
                  <View style={styles.locateInner} />
                </View>
              </TouchableOpacity>
            </View>

            {/* Demand Legend Bar */}
            <View style={styles.legendBar}>
              <View style={styles.legendItem}>
                <View
                  style={[
                    styles.legendDot,
                    { backgroundColor: DELIVERY_COLORS.greenOnline },
                  ]}
                />
                <Text style={styles.legendLabel}>Low</Text>
              </View>
              <View style={styles.legendItem}>
                <View
                  style={[
                    styles.legendDot,
                    { backgroundColor: DELIVERY_COLORS.amber },
                  ]}
                />
                <Text style={styles.legendLabel}>Moderate</Text>
              </View>
              <View style={styles.legendItem}>
                <View
                  style={[
                    styles.legendDot,
                    { backgroundColor: DELIVERY_COLORS.redHigh },
                  ]}
                />
                <Text style={styles.legendLabel}>High</Text>
              </View>
            </View>

            <ScrollView
              style={styles.offersList}
              contentContainerStyle={styles.offersListContent}
              showsVerticalScrollIndicator={false}>
              {offers.length === 0 ? (
                <View style={styles.emptyOffersCard}>
                  <Text style={styles.emptyOffersTitle}>
                    All offers reviewed
                  </Text>
                  <TouchableOpacity
                    style={styles.reloadBtn}
                    onPress={handleRefreshOffers}>
                    <Text style={styles.reloadBtnText}>Refresh Offers</Text>
                  </TouchableOpacity>
                </View>
              ) : (
                offers.map(offer => (
                  <DeliveryOfferCard
                    key={offer.id}
                    offer={offer}
                    onPressCard={() =>
                      navigation.navigate(ROUTES.OFFER_DETAILS, { offer: primary })
                    }
                    onAccept={() => handleAcceptOffer(offer.id)}
                    onDecline={() => handleDeclineOffer(offer.id)}
                  />
                ))
              )}
            </ScrollView>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: DELIVERY_COLORS.peachHeader,
  },
  topHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: DELIVERY_COLORS.peachHeader,
  },
  welcomeText: {
    fontSize: 12,
    color: DELIVERY_COLORS.coral,
  },
  riderNameText: {
    fontSize: 13,
    fontWeight: '600',
    color: DELIVERY_COLORS.coral,
    marginTop: 1,
  },
  profileCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: DELIVERY_COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: DELIVERY_COLORS.cardBorder,
  },
  profileHead: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    borderWidth: 1.4,
    borderColor: DELIVERY_COLORS.coral,
    marginBottom: 1.5,
  },
  profileBody: {
    width: 12,
    height: 5,
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    borderWidth: 1.4,
    borderBottomWidth: 0,
    borderColor: DELIVERY_COLORS.coral,
  },
  bodyContainer: {
    flex: 1,
    position: 'relative',
    justifyContent: 'space-between',
  },
  mapControlsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingTop: 12,
    zIndex: 5,
  },
  powerBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
  },
  powerBtnOutline: {
    backgroundColor: DELIVERY_COLORS.white,
    borderWidth: 1,
    borderColor: DELIVERY_COLORS.coralSoft,
  },
  powerBtnFilled: {
    backgroundColor: DELIVERY_COLORS.coral,
  },
  powerRing: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1.8,
    alignItems: 'center',
  },
  powerStem: {
    width: 2,
    height: 7,
    marginTop: -3,
  },
  singleBottomWrap: {
    paddingHorizontal: 14,
    paddingBottom: 10,
  },
  singleOfferCard: {
    backgroundColor: DELIVERY_COLORS.white,
    borderRadius: 18,
    padding: 16,
    elevation: 5,
    borderWidth: 1,
    borderColor: DELIVERY_COLORS.cardBorder,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardHeaderTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: DELIVERY_COLORS.textPrimary,
  },
  countdownBadge: {
    backgroundColor: DELIVERY_COLORS.coral,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  countdownText: {
    color: DELIVERY_COLORS.white,
    fontSize: 12,
    fontWeight: '700',
  },
  coralDivider: {
    height: 1.5,
    backgroundColor: DELIVERY_COLORS.coral,
    marginVertical: 12,
  },
  amountText: {
    fontSize: 32,
    fontWeight: '800',
    color: DELIVERY_COLORS.textPrimary,
  },
  tipText: {
    fontSize: 13,
    color: DELIVERY_COLORS.textSecondary,
    marginTop: 2,
    marginBottom: 12,
  },
  pillsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  outlinePill: {
    borderWidth: 1,
    borderColor: DELIVERY_COLORS.coral,
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  outlinePillText: {
    fontSize: 12,
    fontWeight: '500',
    color: DELIVERY_COLORS.textPrimary,
  },
  filledPill: {
    backgroundColor: DELIVERY_COLORS.coral,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 4,
  },
  filledPillText: {
    fontSize: 12,
    fontWeight: '600',
    color: DELIVERY_COLORS.white,
  },
  stopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  stopTextCol: {
    marginLeft: 12,
    flex: 1,
  },
  stopTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: DELIVERY_COLORS.textPrimary,
  },
  stopSub: {
    fontSize: 13,
    color: DELIVERY_COLORS.textSecondary,
    marginTop: 2,
  },
  coralDotText: {
    color: DELIVERY_COLORS.coral,
    fontWeight: '700',
  },
  dropPinCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: DELIVERY_COLORS.coralSoft,
    backgroundColor: DELIVERY_COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dropPinInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: DELIVERY_COLORS.coral,
  },
  detailsLinkBtn: {
    alignSelf: 'flex-start',
    marginTop: 2,
    marginBottom: 14,
  },
  detailsLinkText: {
    fontSize: 14,
    fontWeight: '600',
    color: DELIVERY_COLORS.coral,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  declineBtn: {
    flex: 1,
    height: 44,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: DELIVERY_COLORS.coralSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  declineBtnText: {
    fontSize: 15,
    fontWeight: '600',
    color: DELIVERY_COLORS.textPrimary,
  },
  acceptBtn: {
    flex: 1.4,
    height: 44,
    borderRadius: 10,
    backgroundColor: DELIVERY_COLORS.coral,
    alignItems: 'center',
    justifyContent: 'center',
  },
  acceptBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: DELIVERY_COLORS.white,
  },
  paginationRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginTop: 10,
  },
  dotInactive: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#D6D8DD',
  },
  dotActive: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: DELIVERY_COLORS.coral,
  },
  multipleBottomWrap: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: 14,
    paddingBottom: 6,
  },
  mapToolsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 10,
  },
  refreshBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: DELIVERY_COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    elevation: 2,
  },
  refreshSymbol: {
    fontSize: 18,
    fontWeight: '700',
    color: DELIVERY_COLORS.coral,
  },
  updatedPill: {
    backgroundColor: DELIVERY_COLORS.white,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    elevation: 2,
  },
  updatedText: {
    fontSize: 12,
    fontWeight: '500',
    color: DELIVERY_COLORS.textPrimary,
  },
  locateBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: DELIVERY_COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
  },
  locateOuter: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: DELIVERY_COLORS.coral,
    alignItems: 'center',
    justifyContent: 'center',
  },
  locateInner: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: DELIVERY_COLORS.coral,
  },
  legendBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: DELIVERY_COLORS.white,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginBottom: 10,
    elevation: 2,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 6,
  },
  legendLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: DELIVERY_COLORS.textPrimary,
  },
  offersList: {
    maxHeight: 295,
  },
  offersListContent: {
    paddingBottom: 6,
  },
  emptyOffersCard: {
    backgroundColor: DELIVERY_COLORS.white,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },
  emptyOffersTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: DELIVERY_COLORS.textPrimary,
    marginBottom: 10,
  },
  reloadBtn: {
    backgroundColor: DELIVERY_COLORS.coral,
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 10,
  },
  reloadBtnText: {
    color: DELIVERY_COLORS.white,
    fontWeight: '600',
    fontSize: 13,
  },
});

export default NewDeliveryOfferScreen;
