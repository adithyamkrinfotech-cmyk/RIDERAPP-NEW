import React, { useRef, useState } from 'react';
import {
  Animated,
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  StatusBar,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import COLORS from '../../../constants/colors';
import { ROUTES } from '../../../navigation/navigationConfig';
import OnboardingSlide from '../components/OnboardingSlide';
import PaginationDots from '../components/PaginationDots';

const { width } = Dimensions.get('window');

const SKIP_SLIDES = [
  {
    id: '1',
    type: 'earnings',
    title: 'Your\nearnings,\nyour way.',
    subtitle: 'Track your orders, view earnings,\nand get paid on time.',
  },
  {
    id: '2',
    type: 'rider',
    title: 'Deliver the\ngood things',
    subtitle: 'Flexible hours. Fair earnings.\nBe your own boss.',
  },
];

const GET_STARTED_SLIDE = {
  id: '3',
  type: 'rider',
  title: 'Ready to get\nstarted?',
  subtitle: 'Join thousands of delivery partners\nacross your country.',
};

const OnboardingScreen = () => {
  const navigation = useNavigation();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showGetStarted, setShowGetStarted] = useState(false);
  const transitionAnim = useRef(new Animated.Value(1)).current;

  const handleGoToWelcome = () => {
    Animated.timing(transitionAnim, {
      toValue: 0,
      duration: 220,
      useNativeDriver: true,
    }).start(() => {
      if (navigation.getState().routeNames.includes(ROUTES.AUTH)) {
        navigation.navigate(ROUTES.AUTH, { screen: ROUTES.WELCOME });
      } else {
        navigation.navigate(ROUTES.WELCOME);
      }
      transitionAnim.setValue(1);
    });
  };

  const handleSkip = () => {
    Animated.timing(transitionAnim, {
      toValue: 0,
      duration: 220,
      useNativeDriver: true,
    }).start(() => {
      setShowGetStarted(true);
      Animated.spring(transitionAnim, {
        toValue: 1,
        friction: 7,
        tension: 60,
        useNativeDriver: true,
      }).start();
    });
  };

  const onMomentumScrollEnd = (event) => {
    const newIndex = Math.round(event.nativeEvent.contentOffset.x / width);
    setCurrentIndex(newIndex);
  };

  const isEarningsSlide = !showGetStarted && currentIndex === 0;

  return (
    <SafeAreaView
      style={[
        styles.safeArea,
        { backgroundColor: isEarningsSlide ? COLORS.peachBg : '#F98B66' },
      ]}
      edges={['top', 'bottom']}
    >
      <StatusBar
        barStyle="dark-content"
        backgroundColor={isEarningsSlide ? COLORS.peachBg : '#F98B66'}
      />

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
        {showGetStarted ? (
          <OnboardingSlide slide={GET_STARTED_SLIDE} />
        ) : (
          <FlatList
            data={SKIP_SLIDES}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <OnboardingSlide slide={item} />}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            bounces={false}
            onMomentumScrollEnd={onMomentumScrollEnd}
          />
        )}

        {/* White rounded bottom panel */}
        <View style={styles.bottomPanel}>
          {showGetStarted ? (
            <View style={styles.firstSlideButtons}>
              <TouchableOpacity
                style={styles.primaryButton}
                onPress={handleGoToWelcome}
                activeOpacity={0.85}
              >
                <Text style={styles.primaryButtonText}>Get Started</Text>
                <Text style={styles.arrowText}>›</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={handleGoToWelcome}
                activeOpacity={0.8}
              >
                <Text style={styles.secondaryButtonText}>
                  I already have an account
                </Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.paginationFooter}>
              <View style={styles.footerSpacer} />
              <PaginationDots total={2} activeIndex={currentIndex} />
              <TouchableOpacity
                style={styles.skipButton}
                onPress={handleSkip}
                activeOpacity={0.7}
              >
                <Text style={styles.skipText}>Skip</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </Animated.View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  bottomPanel: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 28,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  firstSlideButtons: {
    gap: 14,
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    height: 52,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  primaryButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '600',
  },
  arrowText: {
    color: COLORS.white,
    fontSize: 24,
    fontWeight: '400',
    lineHeight: 26,
    marginTop: -2,
  },
  secondaryButton: {
    backgroundColor: COLORS.white,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    height: 52,
    justifyContent: 'center',
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: COLORS.textPrimary,
    fontSize: 15,
    fontWeight: '500',
  },
  paginationFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 44,
  },
  footerSpacer: {
    width: 48,
  },
  skipButton: {
    width: 48,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  skipText: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: '500',
  },
});

export default OnboardingScreen;
