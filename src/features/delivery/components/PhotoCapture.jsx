import React, { useState } from 'react';
import { Image, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { DELIVERY_COLORS } from '../services/deliveryService';

const PhotoCapture = ({
  customerName = 'Jordan',
  doorNumber = '3B',
  onPhotoConfirmed,
}) => {
  const [capturedPhoto, setCapturedPhoto] = useState(null);

  const handleCapture = () => {
    const timestamp = new Date().toLocaleTimeString([], {
      hour: 'numeric',
      minute: '2-digit',
    });
    setCapturedPhoto({
      capturedAt: timestamp,
      label: `Door ${doorNumber} • Drop-off Bag`,
    });
  };

  const handleRetake = () => {
    setCapturedPhoto(null);
  };

  const handleConfirm = () => {
    if (onPhotoConfirmed && capturedPhoto) {
      onPhotoConfirmed(capturedPhoto);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerBlock}>
        <Text style={styles.title}>Take a Photo</Text>
        <Text style={styles.subtitle}>
          {customerName} asked you to leave it at the door. Take a photo showing
          the bag and door number <Text style={styles.bold}>{doorNumber}</Text>.
        </Text>
      </View>

      <View style={styles.previewOuterCard}>
        {capturedPhoto ? (
          <View style={styles.capturedPreview}>
            <View style={styles.capturedBadge}>
              <Text style={styles.capturedBadgeText}>Photo Captured</Text>
            </View>

            {/* Stylized drop-off bag + door frame preview */}
            <View style={styles.mockPhotoScene}>
              <View style={styles.mockDoor}>
                <Text style={styles.mockDoorNum}>{doorNumber}</Text>
                <View style={styles.mockBag}>
                  <View style={styles.mockBagFold} />
                </View>
              </View>
            </View>

            <Text style={styles.capturedCaption}>
              {capturedPhoto.label} • {capturedPhoto.capturedAt}
            </Text>

            <TouchableOpacity
              style={styles.retakeBtn}
              onPress={handleRetake}
              activeOpacity={0.8}
            >
              <Text style={styles.retakeText}>Retake Photo</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.dashedFrameWrap}>
            <View style={styles.dashedFrame} />
            <Text style={styles.frameHint}>
              Fit the bag and door in the frame
            </Text>
          </View>
        )}
      </View>

      {capturedPhoto ? (
        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={handleConfirm}
          activeOpacity={0.85}
        >
          <Text style={styles.primaryBtnText}>Use This Photo</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={handleCapture}
          activeOpacity={0.85}
        >
          <Image
            source={require('../../../assets/module2/take-photo-button.png')}
            style={styles.primaryButtonImage}
            resizeMode="contain"
            accessibilityLabel="Take Photo"
          />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
  },
  headerBlock: {
    marginBottom: 18,
  },
  title: {
    fontSize: 19,
    fontWeight: '700',
    color: DELIVERY_COLORS.textPrimary,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
    color: DELIVERY_COLORS.textSecondary,
  },
  bold: {
    fontWeight: '700',
    color: DELIVERY_COLORS.textPrimary,
  },
  previewOuterCard: {
    flex: 1,
    backgroundColor: '#FAC5B8',
    borderRadius: 20,
    padding: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    minHeight: 360,
  },
  dashedFrameWrap: {
    width: '100%',
    alignItems: 'center',
  },
  dashedFrame: {
    width: '92%',
    height: 310,
    borderRadius: 18,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: DELIVERY_COLORS.coral,
    marginBottom: 18,
  },
  frameHint: {
    fontSize: 14,
    fontWeight: '600',
    color: DELIVERY_COLORS.textPrimary,
    textAlign: 'center',
  },
  capturedPreview: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  capturedBadge: {
    backgroundColor: DELIVERY_COLORS.coral,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 14,
    marginBottom: 16,
  },
  capturedBadgeText: {
    color: DELIVERY_COLORS.white,
    fontSize: 12,
    fontWeight: '700',
  },
  mockPhotoScene: {
    width: '86%',
    height: 220,
    backgroundColor: DELIVERY_COLORS.white,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  mockDoor: {
    width: 116,
    height: 170,
    borderWidth: 2,
    borderColor: '#D6D9DF',
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    backgroundColor: '#F8F9FA',
  },
  mockDoorNum: {
    fontSize: 18,
    fontWeight: '700',
    color: DELIVERY_COLORS.textPrimary,
  },
  mockBag: {
    width: 56,
    height: 62,
    backgroundColor: '#C9966B',
    borderRadius: 4,
    alignItems: 'center',
  },
  mockBagFold: {
    width: 56,
    height: 14,
    backgroundColor: '#B58054',
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
  },
  capturedCaption: {
    fontSize: 13,
    fontWeight: '600',
    color: DELIVERY_COLORS.textPrimary,
    marginBottom: 12,
  },
  retakeBtn: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 10,
    backgroundColor: DELIVERY_COLORS.white,
    borderWidth: 1,
    borderColor: DELIVERY_COLORS.coral,
  },
  retakeText: {
    fontSize: 13,
    fontWeight: '600',
    color: DELIVERY_COLORS.coral,
  },
  primaryBtn: {
    height: 50,
    borderRadius: 12,
    backgroundColor: DELIVERY_COLORS.coral,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: DELIVERY_COLORS.white,
  },
  primaryButtonImage: {
    width: '100%',
    aspectRatio: 398 / 48,
  },
});

export default PhotoCapture;
