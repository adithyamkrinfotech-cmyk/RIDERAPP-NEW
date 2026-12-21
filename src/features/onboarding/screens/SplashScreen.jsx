import React, { useCallback, useEffect, useRef } from 'react';
import {
  Animated,
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableWithoutFeedback,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import COLORS from '../../../constants/colors';
import { ROUTES } from '../../../navigation/navigationConfig';

const { width } = Dimensions.get('window');

const SplashScreen = () => {
  const navigation = useNavigation();
  const transitionAnim = useRef(new Animated.Value(1)).current;

  const navigateWithAnimation = useCallback(() => {
    Animated.timing(transitionAnim, {
      toValue: 0,
      duration: 220,
      useNativeDriver: true,
    }).start(() => {
      navigation.replace(ROUTES.ONBOARDING);
    });
  }, [navigation, transitionAnim]);

  useEffect(() => {
    const timer = setTimeout(() => {
      navigateWithAnimation();
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigateWithAnimation]);

  const handlePress = () => {
    navigateWithAnimation();
  };

  return (
    <TouchableWithoutFeedback onPress={handlePress}>
      <Animated.View
        style={[
          styles.container,
          {
            opacity: transitionAnim,
            transform: [
              {
                scale: transitionAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.94, 1],
                }),
              },
            ],
          },
        ]}
      >
        <StatusBar
          barStyle="light-content"
          backgroundColor={COLORS.primary}
          translucent={false}
        />

        <View style={styles.centerContent}>
          {/* Stopwatch / Pulse Logo */}
          <View style={styles.logoWrapper}>
            <View style={styles.stopwatchTopButton} />
            <View style={styles.stopwatchSideButton} />
            <View style={styles.stopwatchCircle}>
              <View style={styles.pulseRow}>
                <View style={styles.pulseFlatLeft} />
                <View style={styles.pulseUp} />
                <View style={styles.pulseDown} />
                <View style={styles.pulseFlatRight} />
              </View>
            </View>
          </View>

          <Text style={styles.companyName}>Company Name</Text>
          <Text style={styles.subtitle}>Delivery Partner</Text>

          <Text style={styles.tagline}>
            {'Good Food.\nGreater Opportunities.'}
          </Text>
        </View>

        {/* Decorative layered wave shapes at the bottom */}
        <View style={styles.wavesContainer} pointerEvents="none">
          <View style={styles.waveLayerOne} />
          <View style={styles.waveLayerTwo} />
          <View style={styles.waveLayerThree} />
        </View>
      </Animated.View>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  centerContent: {
    alignItems: 'center',
    paddingHorizontal: 32,
    marginBottom: 80,
    zIndex: 2,
  },
  logoWrapper: {
    width: 84,
    height: 92,
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginBottom: 18,
  },
  stopwatchTopButton: {
    width: 24,
    height: 8,
    backgroundColor: COLORS.white,
    borderRadius: 2,
    marginBottom: 4,
  },
  stopwatchSideButton: {
    position: 'absolute',
    top: 14,
    right: 6,
    width: 10,
    height: 6,
    backgroundColor: COLORS.white,
    borderRadius: 2,
    transform: [{ rotate: '45deg' }],
  },
  stopwatchCircle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 6,
    borderColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pulseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 48,
    height: 24,
    justifyContent: 'center',
  },
  pulseFlatLeft: {
    width: 12,
    height: 5,
    backgroundColor: COLORS.white,
    borderRadius: 2,
  },
  pulseUp: {
    width: 12,
    height: 5,
    backgroundColor: COLORS.white,
    borderRadius: 2,
    transform: [{ rotate: '-55deg' }, { translateY: -3 }],
    marginLeft: -3,
  },
  pulseDown: {
    width: 14,
    height: 5,
    backgroundColor: COLORS.white,
    borderRadius: 2,
    transform: [{ rotate: '55deg' }, { translateY: 2 }],
    marginLeft: -5,
  },
  pulseFlatRight: {
    width: 12,
    height: 5,
    backgroundColor: COLORS.white,
    borderRadius: 2,
    marginLeft: -3,
  },
  companyName: {
    fontSize: 30,
    fontWeight: '700',
    color: COLORS.white,
    letterSpacing: 0.3,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 17,
    fontWeight: '400',
    color: COLORS.white,
    marginTop: 6,
    opacity: 0.95,
    textAlign: 'center',
  },
  tagline: {
    fontSize: 18,
    fontWeight: '400',
    color: COLORS.white,
    textAlign: 'center',
    lineHeight: 26,
    marginTop: 48,
    opacity: 0.95,
  },
  wavesContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 260,
    overflow: 'hidden',
  },
  waveLayerOne: {
    position: 'absolute',
    bottom: -140,
    left: -width * 0.2,
    width: width * 1.4,
    height: 320,
    borderRadius: width * 0.7,
    backgroundColor: COLORS.primaryDark,
    opacity: 0.7,
    transform: [{ rotate: '-8deg' }],
  },
  waveLayerTwo: {
    position: 'absolute',
    bottom: -170,
    right: -width * 0.25,
    width: width * 1.35,
    height: 310,
    borderRadius: width * 0.68,
    backgroundColor: COLORS.primaryDark,
    opacity: 0.9,
    transform: [{ rotate: '10deg' }],
  },
  waveLayerThree: {
    position: 'absolute',
    bottom: -195,
    left: -width * 0.15,
    width: width * 1.3,
    height: 290,
    borderRadius: width * 0.65,
    backgroundColor: COLORS.primaryDeep,
  },
});

export default SplashScreen;
