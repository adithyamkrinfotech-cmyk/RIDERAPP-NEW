import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  Dimensions,
} from 'react-native';
import COLORS from '../../../constants/colors';

const { width } = Dimensions.get('window');
const riderIllustration = require('../../../assets/images/rider-illustration.jpg');

const EarningsCardVisual = () => {
  return (
    <View style={styles.earningsVisualWrapper}>
      {/* Top-right decorative coral rays */}
      <View style={styles.topRightRays}>
        <View style={[styles.ray, styles.rayTopRight1]} />
        <View style={[styles.ray, styles.rayTopRight2]} />
        <View style={[styles.ray, styles.rayTopRight3]} />
      </View>

      {/* Bottom-left decorative coral rays */}
      <View style={styles.bottomLeftRays}>
        <View style={[styles.ray, styles.rayBottomLeft1]} />
        <View style={[styles.ray, styles.rayBottomLeft2]} />
        <View style={[styles.ray, styles.rayBottomLeft3]} />
      </View>

      {/* Rotated coral backing */}
      <View style={styles.coralBacking} />

      {/* Main peach/white outer card */}
      <View style={styles.earningsOuterCard}>
        {/* Top white section */}
        <View style={styles.earningsInnerCard}>
          <Text style={styles.earningsLabel}>Today’s Earnings</Text>
          <Text style={styles.earningsAmount}>$ 500.62</Text>

          <View style={styles.divider} />

          <View style={styles.metricsRow}>
            <View style={styles.metricItem}>
              <Text style={styles.metricValue}>6</Text>
              <Text style={styles.metricLabel}>Deliveries</Text>
            </View>
            <View style={styles.metricItem}>
              <Text style={styles.metricValue}>23.4 mi</Text>
              <Text style={styles.metricLabel}>Distance</Text>
            </View>
            <View style={styles.metricItem}>
              <Text style={styles.metricValue}>$ 120</Text>
              <Text style={styles.metricLabel}>Incentive</Text>
            </View>
          </View>
        </View>

        {/* Bottom white payout section */}
        <View style={styles.payoutCard}>
          <View style={styles.bankIconCircle}>
            <View style={styles.bankRoof} />
            <View style={styles.bankPillars}>
              <View style={styles.bankPillar} />
              <View style={styles.bankPillar} />
              <View style={styles.bankPillar} />
            </View>
            <View style={styles.bankBase} />
          </View>

          <View style={styles.payoutTextGroup}>
            <Text style={styles.payoutLabel}>Next Payout</Text>
            <Text style={styles.payoutAmount}>$ 600</Text>
            <Text style={styles.payoutDate}>on 26 Apr, 2025</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const OnboardingSlide = ({ slide }) => {
  if (slide.type === 'earnings') {
    return (
      <View style={[styles.slideContainer, styles.peachSlide]}>
        <View style={styles.textSection}>
          <Text style={styles.heading}>{slide.title}</Text>
          <Text style={styles.subtitle}>{slide.subtitle}</Text>
        </View>

        <View style={styles.centerVisualContainer}>
          <EarningsCardVisual />
        </View>
      </View>
    );
  }

  return (
    <ImageBackground
      source={riderIllustration}
      style={styles.slideContainer}
      resizeMode="cover"
    >
      <View style={styles.textSection}>
        <Text style={styles.heading}>{slide.title}</Text>
        <Text style={styles.subtitle}>{slide.subtitle}</Text>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  slideContainer: {
    width,
    flex: 1,
    paddingTop: 48,
  },
  peachSlide: {
    backgroundColor: COLORS.peachBg,
  },
  textSection: {
    paddingHorizontal: 24,
  },
  heading: {
    fontSize: 40,
    fontWeight: '700',
    color: COLORS.black,
    lineHeight: 46,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 17,
    fontWeight: '400',
    color: COLORS.textPrimary,
    lineHeight: 24,
    marginTop: 14,
  },
  centerVisualContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 24,
  },
  earningsVisualWrapper: {
    width: width * 0.78,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  coralBacking: {
    position: 'absolute',
    width: '96%',
    height: '96%',
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    transform: [{ rotate: '-4deg' }],
  },
  earningsOuterCard: {
    width: '100%',
    backgroundColor: COLORS.peachBg,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    padding: 10,
    gap: 10,
  },
  earningsInnerCard: {
    backgroundColor: COLORS.white,
    borderRadius: 10,
    padding: 14,
  },
  earningsLabel: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontWeight: '400',
  },
  earningsAmount: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.black,
    marginTop: 4,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 10,
  },
  metricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metricItem: {
    alignItems: 'center',
    flex: 1,
  },
  metricValue: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.black,
  },
  metricLabel: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  payoutCard: {
    backgroundColor: COLORS.white,
    borderRadius: 10,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  bankIconCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#D8DDE6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bankRoof: {
    width: 0,
    height: 0,
    borderLeftWidth: 12,
    borderRightWidth: 12,
    borderBottomWidth: 8,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: '#2B4C8C',
    marginBottom: 2,
  },
  bankPillars: {
    flexDirection: 'row',
    gap: 4,
  },
  bankPillar: {
    width: 3,
    height: 10,
    backgroundColor: '#2B4C8C',
  },
  bankBase: {
    width: 22,
    height: 3,
    backgroundColor: '#2B4C8C',
    marginTop: 2,
  },
  payoutTextGroup: {
    flex: 1,
  },
  payoutLabel: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  payoutAmount: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.black,
    marginTop: 2,
  },
  payoutDate: {
    fontSize: 13,
    color: COLORS.textPrimary,
    marginTop: 2,
  },
  topRightRays: {
    position: 'absolute',
    top: -28,
    right: -20,
    width: 48,
    height: 48,
  },
  bottomLeftRays: {
    position: 'absolute',
    bottom: -32,
    left: -24,
    width: 48,
    height: 48,
  },
  ray: {
    position: 'absolute',
    width: 5,
    height: 24,
    borderRadius: 3,
    backgroundColor: COLORS.primary,
  },
  rayTopRight1: {
    top: 0,
    left: 10,
    transform: [{ rotate: '15deg' }],
  },
  rayTopRight2: {
    top: 8,
    left: 24,
    transform: [{ rotate: '45deg' }],
  },
  rayTopRight3: {
    top: 22,
    left: 32,
    transform: [{ rotate: '75deg' }],
  },
  rayBottomLeft1: {
    bottom: 20,
    right: 30,
    transform: [{ rotate: '75deg' }],
  },
  rayBottomLeft2: {
    bottom: 8,
    right: 20,
    transform: [{ rotate: '45deg' }],
  },
  rayBottomLeft3: {
    bottom: 0,
    right: 8,
    transform: [{ rotate: '15deg' }],
  },
});

export default OnboardingSlide;
