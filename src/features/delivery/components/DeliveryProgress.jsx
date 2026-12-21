import React from 'react';
import { Image, ImageBackground, View, Text, StyleSheet } from 'react-native';
import { DELIVERY_COLORS } from '../services/deliveryService';

const DemandMarker = ({ source, style }) => (
  <Image
    source={source}
    style={[styles.heatMarker, style]}
    resizeMode="contain"
  />
);

export const MockMapView = ({
  showRoute = false,
  showHeatZones = false,
  showDestinationPin = false,
  style,
  children,
}) => {
  return (
    <ImageBackground
      source={require('../../../assets/module2/delivery-map.png')}
      style={[styles.mapContainer, style]}
      resizeMode="cover"
    >
      {/* Heat zones for Screen 03 (Multiple Delivery Offers) */}
      {showHeatZones ? (
        <>
          <DemandMarker
            source={require('../../../assets/module2/demand-high.png')}
            style={styles.demandHighOne}
          />
          <DemandMarker
            source={require('../../../assets/module2/demand-moderate.png')}
            style={styles.demandModerateOne}
          />
          <DemandMarker
            source={require('../../../assets/module2/demand-low.png')}
            style={styles.demandLowOne}
          />
          <DemandMarker
            source={require('../../../assets/module2/demand-high.png')}
            style={styles.demandHighTwo}
          />
          <DemandMarker
            source={require('../../../assets/module2/demand-high.png')}
            style={styles.demandHighThree}
          />
          <DemandMarker
            source={require('../../../assets/module2/demand-low.png')}
            style={styles.demandLowTwo}
          />
          <DemandMarker
            source={require('../../../assets/module2/demand-high.png')}
            style={styles.demandHighFour}
          />
          <DemandMarker
            source={require('../../../assets/module2/demand-moderate.png')}
            style={styles.demandModerateTwo}
          />
          <DemandMarker
            source={require('../../../assets/module2/demand-low.png')}
            style={styles.demandLowThree}
          />
          <DemandMarker
            source={require('../../../assets/module2/demand-high.png')}
            style={styles.demandHighFive}
          />
        </>
      ) : null}

      {/* Route polyline for Screens 05 & 08 */}
      {showRoute ? (
        <Image
          source={require('../../../assets/module2/delivery-route.png')}
          style={styles.routeImage}
          resizeMode="contain"
          pointerEvents="none"
        />
      ) : null}

      {/* Destination pin marker */}
      {showDestinationPin ? (
        <View style={styles.destPinWrap}>
          <View style={styles.destPinHead}>
            <View style={styles.destPinInner} />
          </View>
          <View style={styles.destPinTip} />
        </View>
      ) : null}

      {/* Rider location pulse marker */}
      <Image
        source={require('../../../assets/module2/map-location-marker.png')}
        style={[
          styles.riderMarker,
          showRoute ? styles.riderPosRoute : styles.riderPosCenter,
        ]}
      />

      {children}
    </ImageBackground>
  );
};

const DeliveryProgress = ({ stepLabel, etaText, distanceText, style }) => {
  return (
    <View style={[styles.progressContainer, style]}>
      <View style={styles.progressHeader}>
        <Text style={styles.stepLabel}>{stepLabel}</Text>
        {etaText || distanceText ? (
          <Text style={styles.etaText}>
            {etaText}
            {etaText && distanceText ? ' • ' : ''}
            <Text style={styles.distanceText}>{distanceText}</Text>
          </Text>
        ) : null}
      </View>
      <View style={styles.coralLine} />
    </View>
  );
};

const styles = StyleSheet.create({
  mapContainer: {
    backgroundColor: DELIVERY_COLORS.mapBg,
    overflow: 'hidden',
    position: 'relative',
  },
  heatMarker: {
    position: 'absolute',
    width: 58,
    height: 58,
  },
  demandHighOne: {
    top: '20%',
    left: '11%',
  },
  demandModerateOne: {
    top: '18%',
    left: '27%',
  },
  demandLowOne: {
    top: '14%',
    left: '50%',
  },
  demandHighTwo: {
    top: '22%',
    left: '59%',
  },
  demandHighThree: {
    top: '25%',
    left: '38%',
  },
  demandLowTwo: {
    top: '30%',
    left: '25%',
  },
  demandHighFour: {
    top: '36%',
    left: '8%',
  },
  demandModerateTwo: {
    top: '35%',
    left: '70%',
  },
  demandLowThree: {
    top: '42%',
    left: '26%',
  },
  demandHighFive: {
    top: '40%',
    left: '52%',
  },
  routeImage: {
    position: 'absolute',
    top: '37%',
    left: '29%',
    width: '48%',
    aspectRatio: 188 / 101,
  },
  destPinWrap: {
    position: 'absolute',
    top: '33%',
    left: '62.5%',
    alignItems: 'center',
  },
  destPinHead: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: DELIVERY_COLORS.coral,
    alignItems: 'center',
    justifyContent: 'center',
  },
  destPinInner: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: DELIVERY_COLORS.white,
  },
  destPinTip: {
    width: 0,
    height: 0,
    borderLeftWidth: 5,
    borderRightWidth: 5,
    borderTopWidth: 7,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: DELIVERY_COLORS.coral,
    marginTop: -2,
  },
  riderMarker: {
    position: 'absolute',
    width: 56,
    height: 56,
  },
  riderPosCenter: {
    top: '42%',
    left: '50%',
    marginLeft: -28,
    marginTop: -28,
  },
  riderPosRoute: {
    top: '42%',
    left: '21%',
  },
  progressContainer: {
    width: '100%',
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  stepLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: DELIVERY_COLORS.coral,
    letterSpacing: 0.4,
  },
  etaText: {
    fontSize: 13,
    fontWeight: '600',
    color: DELIVERY_COLORS.textPrimary,
  },
  distanceText: {
    fontWeight: '500',
    color: DELIVERY_COLORS.textSecondary,
  },
  coralLine: {
    height: 1.5,
    backgroundColor: DELIVERY_COLORS.coral,
    width: '100%',
  },
});

export default DeliveryProgress;
