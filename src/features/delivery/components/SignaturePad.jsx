import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  PanResponder,
  StyleSheet,
} from 'react-native';
import { DELIVERY_COLORS } from '../services/deliveryService';

const SignaturePad = ({
  defaultSignerName = 'Jordan M.',
  onConfirmSignature,
}) => {
  const [points, setPoints] = useState([]);
  const [signerName, setSignerName] = useState(defaultSignerName);
  const [errorMsg, setErrorMsg] = useState('');

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: evt => {
        const { locationX, locationY } = evt.nativeEvent;
        setErrorMsg('');
        setPoints(prev => [...prev, { x: locationX, y: locationY }]);
      },
      onPanResponderMove: evt => {
        const { locationX, locationY } = evt.nativeEvent;
        setPoints(prev => [...prev, { x: locationX, y: locationY }]);
      },
    }),
  ).current;

  const handleClear = () => {
    setPoints([]);
    setErrorMsg('');
  };

  const handleConfirm = () => {
    if (points.length === 0) {
      setErrorMsg('Please ask the customer to sign above the line.');
      return;
    }
    if (!signerName.trim()) {
      setErrorMsg('Please enter the name of the person signing.');
      return;
    }
    setErrorMsg('');
    if (onConfirmSignature) {
      onConfirmSignature({
        signerName: signerName.trim(),
        strokeCount: points.length,
      });
    }
  };

  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.title}>Customer Signature</Text>
        <Text style={styles.subtitle}>
          Hand the phone to the customer and ask them to sign below.
        </Text>

        <View style={styles.canvasBox} {...panResponder.panHandlers}>
          {points.map((pt, index) => (
            <View
              key={`pt-${index}`}
              style={[
                styles.strokeDot,
                {
                  left: pt.x - 2,
                  top: pt.y - 2,
                },
              ]}
            />
          ))}

          <View style={styles.canvasFooter} pointerEvents="none">
            <View style={styles.signLine} />
            <View style={styles.signHintRow}>
              <Text style={styles.signLineHint}>Sign above the Line</Text>
              {points.length > 0 ? (
                <Text style={styles.signedTag}>Signed</Text>
              ) : null}
            </View>
          </View>
        </View>

        {points.length > 0 ? (
          <TouchableOpacity
            style={styles.clearBtn}
            onPress={handleClear}
            activeOpacity={0.75}>
            <Text style={styles.clearText}>Clear Signature</Text>
          </TouchableOpacity>
        ) : null}

        <Text style={styles.inputLabel}>Name of person signing</Text>
        <TextInput
          style={styles.nameInput}
          value={signerName}
          onChangeText={setSignerName}
          placeholder="Customer name"
          placeholderTextColor={DELIVERY_COLORS.textMuted}
        />

        {errorMsg ? <Text style={styles.errorText}>{errorMsg}</Text> : null}
      </View>

      <TouchableOpacity
        style={styles.confirmBtn}
        onPress={handleConfirm}
        activeOpacity={0.85}>
        <Text style={styles.confirmText}>Confirm Signature</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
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
    marginBottom: 18,
  },
  canvasBox: {
    height: 310,
    borderRadius: 18,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: DELIVERY_COLORS.coral,
    backgroundColor: 'rgba(255, 255, 255, 0.35)',
    overflow: 'hidden',
    justifyContent: 'flex-end',
    padding: 18,
    position: 'relative',
  },
  strokeDot: {
    position: 'absolute',
    width: 4.5,
    height: 4.5,
    borderRadius: 2.25,
    backgroundColor: DELIVERY_COLORS.textPrimary,
  },
  canvasFooter: {
    width: '100%',
  },
  signLine: {
    height: 1.5,
    backgroundColor: DELIVERY_COLORS.coral,
    marginBottom: 10,
  },
  signHintRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  signLineHint: {
    fontSize: 14,
    fontWeight: '500',
    color: DELIVERY_COLORS.textPrimary,
  },
  signedTag: {
    fontSize: 12,
    fontWeight: '700',
    color: DELIVERY_COLORS.greenOnline,
  },
  clearBtn: {
    alignSelf: 'flex-end',
    marginTop: 8,
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  clearText: {
    fontSize: 13,
    fontWeight: '600',
    color: DELIVERY_COLORS.coral,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: DELIVERY_COLORS.textPrimary,
    marginTop: 18,
    marginBottom: 8,
  },
  nameInput: {
    height: 48,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#D6D0CC',
    backgroundColor: DELIVERY_COLORS.white,
    paddingHorizontal: 14,
    fontSize: 15,
    color: DELIVERY_COLORS.textPrimary,
  },
  errorText: {
    marginTop: 8,
    fontSize: 13,
    color: DELIVERY_COLORS.redHigh,
  },
  confirmBtn: {
    height: 50,
    borderRadius: 12,
    backgroundColor: DELIVERY_COLORS.coral,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
  },
  confirmText: {
    fontSize: 15,
    fontWeight: '700',
    color: DELIVERY_COLORS.white,
  },
});

export default SignaturePad;
