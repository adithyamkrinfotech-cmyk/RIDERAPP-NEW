import React from 'react';
import { Image, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { DELIVERY_COLORS } from '../../delivery/services/deliveryService';

export const RestaurantBadge = ({ brandType = 'starbucks', size = 44 }) => {
  const isBurgerKing = brandType === 'burgerking';

  if (!isBurgerKing) {
    return (
      <Image
        source={require('../../../assets/module2/starbucks-logo.png')}
        style={{ width: size, height: size }}
        resizeMode="contain"
        accessibilityLabel="Starbucks"
      />
    );
  }

  return (
    <View
      style={[
        styles.brandCircle,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
        },
        styles.burgerKingCircle,
      ]}
    >
      <View style={styles.bkInner}>
        <View style={styles.bkBunTop} />
        <Text style={styles.bkText}>BURGER{'\n'}KING</Text>
        <View style={styles.bkBunBottom} />
      </View>
    </View>
  );
};

const DeliveryOfferCard = ({
  offer,
  onAccept,
  onDecline,
  onPressCard,
  style,
}) => {
  return (
    <TouchableOpacity
      style={[styles.card, style]}
      onPress={onPressCard}
      activeOpacity={onPressCard ? 0.9 : 1}
    >
      <View style={styles.topRow}>
        <RestaurantBadge brandType={offer.brandType} size={46} />
        <View style={styles.infoCol}>
          <View style={styles.titleRow}>
            <Text style={styles.title}>{offer.restaurantName}</Text>
            <View style={styles.demandBadge}>
              <Text style={styles.demandText}>{offer.demandLabel}</Text>
            </View>
          </View>
          <Text style={styles.metaText}>
            {offer.distance} • {offer.duration} • {offer.itemsCount} items
          </Text>
          <View style={styles.prepaidRow}>
            <View style={styles.prepaidDot}>
              <View style={styles.checkTick} />
            </View>
            <Text style={styles.prepaidText}>{offer.paymentType}</Text>
          </View>
        </View>
      </View>

      <View style={styles.actionsRow}>
        <TouchableOpacity
          style={styles.declineBtn}
          onPress={onDecline}
          activeOpacity={0.8}
        >
          <Text style={styles.declineText}>Decline</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.acceptBtn}
          onPress={onAccept}
          activeOpacity={0.8}
        >
          <Text style={styles.acceptText}>Accept</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: DELIVERY_COLORS.white,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: DELIVERY_COLORS.cardBorder,
    marginBottom: 12,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  infoCol: {
    flex: 1,
    marginLeft: 12,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: DELIVERY_COLORS.textPrimary,
  },
  demandBadge: {
    backgroundColor: '#FBE0DD',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  demandText: {
    fontSize: 11,
    fontWeight: '600',
    color: DELIVERY_COLORS.coralDark,
  },
  metaText: {
    fontSize: 13,
    color: DELIVERY_COLORS.textSecondary,
    marginTop: 2,
  },
  prepaidRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  prepaidDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: DELIVERY_COLORS.coral,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 6,
  },
  checkTick: {
    width: 6,
    height: 3.5,
    borderLeftWidth: 1.5,
    borderBottomWidth: 1.5,
    borderColor: DELIVERY_COLORS.white,
    transform: [{ rotate: '-45deg' }, { translateY: -0.5 }],
  },
  prepaidText: {
    fontSize: 12,
    fontWeight: '600',
    color: DELIVERY_COLORS.coral,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  declineBtn: {
    flex: 1,
    height: 40,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: DELIVERY_COLORS.coralSoft,
    backgroundColor: DELIVERY_COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  declineText: {
    fontSize: 14,
    fontWeight: '600',
    color: DELIVERY_COLORS.textPrimary,
  },
  acceptBtn: {
    flex: 1,
    height: 40,
    borderRadius: 10,
    backgroundColor: DELIVERY_COLORS.coral,
    alignItems: 'center',
    justifyContent: 'center',
  },
  acceptText: {
    fontSize: 14,
    fontWeight: '600',
    color: DELIVERY_COLORS.white,
  },
  brandCircle: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    overflow: 'hidden',
  },
  burgerKingCircle: {
    backgroundColor: '#F5EBDC',
    borderColor: '#1A5296',
  },
  bkInner: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  bkBunTop: {
    width: 24,
    height: 5,
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    backgroundColor: '#F59E0B',
    marginBottom: 1,
  },
  bkText: {
    fontSize: 7,
    fontWeight: '900',
    color: '#D62300',
    textAlign: 'center',
    lineHeight: 8,
  },
  bkBunBottom: {
    width: 24,
    height: 4,
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
    backgroundColor: '#F59E0B',
    marginTop: 1,
  },
});

export default DeliveryOfferCard;
