import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StatusBar,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ROUTES } from '../../../navigation/navigationConfig';
import { DELIVERY_COLORS } from '../../delivery/services/deliveryService';
import { ForwardChevron } from '../../delivery/components/OrderSummary';
import {
  DASHBOARD_MOCK,
  updateOnlineStatus,
} from '../services/dashboardService';

const ProfileIcon = () => (
  <View style={styles.profileIconWrap}>
    <View style={styles.profileHead} />
    <View style={styles.profileShoulders} />
  </View>
);

const CityScooterScene = () => (
  <View style={styles.sceneContainer} pointerEvents="none">
    <Image
      source={require('../../../assets/images/dashboard-rider-city.png')}
      style={styles.sceneImage}
      resizeMode="cover"
    />
  </View>
);

const DashboardScreen = ({ navigation }) => {
  const handleGoOnline = async () => {
    await updateOnlineStatus(true);
    navigation.navigate(ROUTES.DELIVERY, {
      screen: ROUTES.NEW_DELIVERY_OFFER,
      params: { mode: 'single' },
    });
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="#FB7A58" />
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <CityScooterScene />

        {/* Top header */}
        <View style={styles.topHeader}>
          <View>
            <Text style={styles.welcomeLabel}>Welcome Back,</Text>
            <Text style={styles.riderName}>{DASHBOARD_MOCK.riderName}</Text>
          </View>
          <TouchableOpacity
            style={styles.profileBtn}
            onPress={() => navigation.navigate(ROUTES.PROFILE)}
            activeOpacity={0.85}
          >
            <ProfileIcon />
          </TouchableOpacity>
        </View>

        {/* Hero text */}
        <View style={styles.heroBlock}>
          <Text style={styles.heroTitle}>You’re all set!</Text>
          <Text style={styles.heroSubtitle}>
            Go online to start receiving orders{'\n'}and earn today.
          </Text>
        </View>

        {/* City & Scooter illustration */}
        <View style={styles.illustrationArea} />

        {/* Bottom offline status card */}
        <View style={styles.bottomCard}>
          <View style={styles.statusRow}>
            <View style={styles.offlineDot} />
            <Text style={styles.offlineText}>Your Offline</Text>
          </View>

          <TouchableOpacity
            style={styles.goOnlineBtn}
            onPress={handleGoOnline}
            activeOpacity={0.85}
          >
            <Text style={styles.goOnlineText}>Go Online</Text>
            <View style={styles.chevronSpacer}>
              <ForwardChevron color={DELIVERY_COLORS.white} size={8} />
            </View>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#FB7D5B',
  },
  safeArea: {
    flex: 1,
    justifyContent: 'space-between',
  },
  topHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingTop: 10,
  },
  welcomeLabel: {
    fontSize: 13,
    color: DELIVERY_COLORS.white,
    opacity: 0.92,
  },
  riderName: {
    fontSize: 14,
    fontWeight: '600',
    color: DELIVERY_COLORS.white,
    marginTop: 2,
  },
  profileBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: DELIVERY_COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileIconWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileHead: {
    width: 8,
    height: 8,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: DELIVERY_COLORS.coral,
    marginBottom: 1.5,
  },
  profileShoulders: {
    width: 14,
    height: 6,
    borderTopLeftRadius: 7,
    borderTopRightRadius: 7,
    borderWidth: 1.5,
    borderBottomWidth: 0,
    borderColor: DELIVERY_COLORS.coral,
  },
  heroBlock: {
    paddingHorizontal: 18,
    marginTop: 22,
  },
  heroTitle: {
    fontSize: 34,
    fontWeight: '800',
    color: DELIVERY_COLORS.white,
    marginBottom: 10,
  },
  heroSubtitle: {
    fontSize: 17,
    lineHeight: 24,
    color: DELIVERY_COLORS.white,
    opacity: 0.95,
  },
  illustrationArea: {
    flex: 1,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  sceneContainer: {
    position: 'absolute',
    top: '27%',
    left: 0,
    right: 0,
    bottom: 0,
    overflow: 'hidden',
    backgroundColor: '#FB7D5B',
  },
  sceneImage: {
    width: '100%',
    height: '100%',
  },
  bottomCard: {
    backgroundColor: DELIVERY_COLORS.white,
    marginHorizontal: 14,
    marginBottom: 14,
    borderRadius: 16,
    padding: 16,
    elevation: 4,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  offlineDot: {
    width: 9,
    height: 9,
    borderRadius: 4.5,
    backgroundColor: DELIVERY_COLORS.coral,
    marginRight: 8,
  },
  offlineText: {
    fontSize: 13,
    fontWeight: '600',
    color: DELIVERY_COLORS.textPrimary,
  },
  goOnlineBtn: {
    height: 48,
    borderRadius: 12,
    backgroundColor: DELIVERY_COLORS.coral,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  goOnlineText: {
    fontSize: 15,
    fontWeight: '700',
    color: DELIVERY_COLORS.white,
  },
  chevronSpacer: {
    marginLeft: 10,
  },
});

export default DashboardScreen;
