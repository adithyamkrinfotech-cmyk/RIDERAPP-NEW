import React from 'react';
import { View, Text, StyleSheet, StatusBar, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute } from '@react-navigation/native';
import COLORS from '../../../constants/colors';

const DEFAULT_APPLICANT = {
  initials: 'SP',
  name: 'Saral P V',
  phone: '+91 8943705339',
  aadhaarNumber: 'XXXX-XXXX-XXXX-2354',
  licenseNumber: 'XX-XX-XXXX-XXX2354',
  vehicleType: 'Bike',
  registrationNumber: 'KA13S1234',
};

const ApplicationPendingScreen = () => {
  const route = useRoute();
  const applicant = route?.params?.applicant || DEFAULT_APPLICANT;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.peachBg} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          {/* Warning Icon inside Circular Outline */}
          <View style={styles.iconCircle}>
            <View style={styles.warningTriangle}>
              <Text style={styles.warningExclamation}>!</Text>
            </View>
          </View>

          <Text style={styles.heading}>Application Under review</Text>
          <Text style={styles.subtitle}>
            Your request for a rider has been submitted. Check back in some
            time.
          </Text>

          <View style={styles.divider} />

          {/* Applicant Profile Row */}
          <View style={styles.profileRow}>
            <View style={styles.initialsCircle}>
              <Text style={styles.initialsText}>{applicant.initials}</Text>
            </View>
            <View style={styles.profileInfo}>
              <Text style={styles.applicantName}>{applicant.name}</Text>
              <Text style={styles.applicantPhone}>{applicant.phone}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          {/* Document & Vehicle Details Grid */}
          <View style={styles.detailsGrid}>
            <View style={styles.detailRow}>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Aadhar Number</Text>
                <Text style={styles.detailValue}>
                  {applicant.aadhaarNumber}
                </Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>License Number</Text>
                <Text style={styles.detailValue}>
                  {applicant.licenseNumber}
                </Text>
              </View>
            </View>

            <View style={styles.detailRow}>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Vehicle Type</Text>
                <Text style={styles.detailValue}>{applicant.vehicleType}</Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Registration Number</Text>
                <Text style={styles.detailValue}>
                  {applicant.registrationNumber}
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.peachBg,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 56,
    paddingBottom: 24,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 24,
    borderWidth: 1,
    borderColor: '#F2E6DF',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
  },
  iconCircle: {
    width: 112,
    height: 112,
    borderRadius: 56,
    borderWidth: 1.5,
    borderColor: '#F7E7C6',
    backgroundColor: '#FFFDF8',
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 18,
  },
  warningTriangle: {
    width: 60,
    height: 54,
    borderRadius: 10,
    backgroundColor: '#B55B06',
    justifyContent: 'center',
    alignItems: 'center',
  },
  warningExclamation: {
    fontSize: 32,
    fontWeight: '700',
    color: COLORS.white,
  },
  heading: {
    fontSize: 22,
    fontWeight: '600',
    color: COLORS.black,
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 13.5,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 19,
    paddingHorizontal: 8,
  },
  divider: {
    height: 1,
    backgroundColor: '#EFEFEF',
    marginVertical: 18,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  initialsCircle: {
    width: 62,
    height: 62,
    borderRadius: 31,
    borderWidth: 1,
    borderColor: '#D0D5DD',
    backgroundColor: '#F9FAFB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  initialsText: {
    fontSize: 22,
    fontWeight: '500',
    color: COLORS.black,
  },
  profileInfo: {
    flex: 1,
  },
  applicantName: {
    fontSize: 19,
    fontWeight: '500',
    color: COLORS.black,
    marginBottom: 4,
  },
  applicantPhone: {
    fontSize: 14.5,
    color: COLORS.textSecondary,
  },
  detailsGrid: {
    gap: 16,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  detailItem: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 12.5,
    color: COLORS.textMuted,
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 13.5,
    fontWeight: '600',
    color: COLORS.black,
  },
});

export default ApplicationPendingScreen;
