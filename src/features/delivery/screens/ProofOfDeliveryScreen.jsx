import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ROUTES } from '../../../navigation/navigationConfig';
import {
  DELIVERY_COLORS,
  DELIVERY_MOCK,
  submitProofOfDelivery,
} from '../services/deliveryService';
import { BackChevron } from '../components/OrderSummary';
import PhotoCapture from '../components/PhotoCapture';
import DeliveryOTP from '../components/DeliveryOTP';
import SignaturePad from '../components/SignaturePad';

const ScooterIllustration = () => (
  <Image
    source={require('../../../assets/module2/scooter-rider.png')}
    style={styles.scooterScene}
    resizeMode="contain"
    accessibilityLabel="Delivery rider on a scooter"
  />
);

// Crop the supplied icon sheet while keeping the existing cards and labels.
const PROOF_ICON_CROPS = {
  camera: { left: 70, top: 186, width: 40, height: 40 },
  otp: { left: 194, top: 186, width: 42, height: 40 },
  signature: { left: 320, top: 186, width: 42, height: 40 },
};

const PROOF_METHOD_REFERENCE = { width: 430, height: 310, contentWidth: 360 };

const ProofMethodIcon = ({ crop }) => {
  const { width } = useWindowDimensions();
  const scale = (width - 44) / PROOF_METHOD_REFERENCE.contentWidth;

  return (
    <View
      style={[
        styles.proofIconCrop,
        { width: crop.width * scale, height: crop.height * scale },
      ]}
    >
      <Image
        source={require('../../../assets/module2/proof-method-options.png')}
        style={[
          styles.proofIconSheet,
          {
            width: PROOF_METHOD_REFERENCE.width * scale,
            height: PROOF_METHOD_REFERENCE.height * scale,
            left: -crop.left * scale,
            top: -crop.top * scale,
          },
        ]}
        resizeMode="stretch"
        pointerEvents="none"
      />
    </View>
  );
};

const ProofOfDeliveryScreen = ({ navigation, route }) => {
  const initialStep = route?.params?.step || 'select';
  const [step, setStep] = useState(initialStep);

  useEffect(() => {
    if (route?.params?.step) {
      setStep(route.params.step);
    }
  }, [route?.params?.step]);

  const handleBack = () => {
    if (step !== 'select') {
      setStep('select');
    } else {
      navigation.goBack();
    }
  };

  const completeProofStep = async (method, payload) => {
    await submitProofOfDelivery({ method, ...payload });
    navigation.navigate(ROUTES.DROP_OFF, {
      mode: 'confirm',
      proofMethod: method,
      proofTime: DELIVERY_MOCK.deliveredTime,
    });
  };

  if (step === 'select') {
    /* SCREEN 10 – ALMOST THERE! */
    return (
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <StatusBar
          barStyle="dark-content"
          backgroundColor={DELIVERY_COLORS.peachBg}
        />

        <View style={styles.selectContainer}>
          <ScooterIllustration />

          <Text style={styles.almostTitle}>Almost there!</Text>
          <Text style={styles.almostSub}>
            Please upload a photo, get customer code or customer signature to
            confirm delivery.
          </Text>

          <View style={styles.optionsRow}>
            <TouchableOpacity
              style={styles.optionCard}
              onPress={() => setStep('photo')}
              activeOpacity={0.85}
            >
              <ProofMethodIcon crop={PROOF_ICON_CROPS.camera} />
              <Text style={styles.optionLabel}>Take photo</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.optionCard}
              onPress={() => setStep('otp')}
              activeOpacity={0.85}
            >
              <ProofMethodIcon crop={PROOF_ICON_CROPS.otp} />
              <Text style={styles.optionLabel}>OTP</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.optionCard}
              onPress={() => setStep('signature')}
              activeOpacity={0.85}
            >
              <ProofMethodIcon crop={PROOF_ICON_CROPS.signature} />
              <Text style={styles.optionLabel}>Signature</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  /* SCREENS 11, 12, 13 – PROOF OF DELIVERY SUB-SCREENS */
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={DELIVERY_COLORS.peachBg}
      />

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={handleBack}
          activeOpacity={0.75}
        >
          <BackChevron />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Proof of Delivery</Text>
      </View>

      <KeyboardAvoidingView
        style={styles.flexOne}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          style={styles.flexOne}
          contentContainerStyle={styles.subScreenContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {step === 'photo' ? (
            <PhotoCapture
              customerName="Jordan"
              doorNumber="3B"
              onPhotoConfirmed={photo => completeProofStep('photo', photo)}
            />
          ) : null}

          {step === 'otp' ? (
            <DeliveryOTP
              customerName={DELIVERY_MOCK.customerName}
              expectedOtp={DELIVERY_MOCK.expectedOtp}
              onVerified={code => completeProofStep('otp', { code })}
            />
          ) : null}

          {step === 'signature' ? (
            <SignaturePad
              defaultSignerName={DELIVERY_MOCK.customerName}
              onConfirmSignature={sig => completeProofStep('signature', sig)}
            />
          ) : null}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: DELIVERY_COLORS.peachBg,
  },
  flexOne: {
    flex: 1,
  },
  selectContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 22,
  },
  scooterImage: {
    width: 210,
    height: 185,
    marginBottom: 20,
  },
  scooterScene: {
    width: 220,
    height: 170,
    marginBottom: 24,
  },
  almostTitle: {
    fontSize: 30,
    fontWeight: '800',
    color: DELIVERY_COLORS.textPrimary,
    marginBottom: 10,
  },
  almostSub: {
    fontSize: 14.5,
    lineHeight: 21,
    textAlign: 'center',
    color: DELIVERY_COLORS.textPrimary,
    marginBottom: 28,
    paddingHorizontal: 10,
  },
  optionsRow: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  optionCard: {
    flex: 1,
    height: 98,
    backgroundColor: DELIVERY_COLORS.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: DELIVERY_COLORS.cardBorder,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  optionLabel: {
    fontSize: 13.5,
    fontWeight: '600',
    color: DELIVERY_COLORS.textPrimary,
    marginTop: 10,
  },
  proofIconCrop: {
    overflow: 'hidden',
  },
  proofIconSheet: {
    position: 'absolute',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  backBtn: {
    padding: 6,
    marginRight: 8,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: DELIVERY_COLORS.textPrimary,
  },
  subScreenContent: {
    flexGrow: 1,
    paddingHorizontal: 18,
    paddingBottom: 18,
  },
});

export default ProofOfDeliveryScreen;
