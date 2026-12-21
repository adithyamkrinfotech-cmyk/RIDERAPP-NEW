import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { EARNINGS_COLORS } from '../../earnings/services/earningsService';
import { FAQ_MOCK } from '../../profile/services/profileService';
import FAQItem from '../components/FAQItem';

const SearchIcon = () => (
  <View style={styles.searchIconWrap}>
    <View style={styles.searchCircle} />
    <View style={styles.searchHandle} />
  </View>
);

const HeadphoneIcon = () => (
  <View style={styles.headphoneWrap}>
    <View style={styles.headphoneArc} />
    <View style={styles.headphoneCups}>
      <View style={styles.cup} />
      <View style={styles.cup} />
    </View>
  </View>
);

const SupportFAQScreen = ({ navigation }) => {
  const [query, setQuery] = useState('');
  const [expandedId, setExpandedId] = useState('faq-6');
  const [supportMessage, setSupportMessage] = useState('');

  const filteredFaqs = FAQ_MOCK.filter(item =>
    item.question.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" backgroundColor={EARNINGS_COLORS.bg} />

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
          activeOpacity={0.75}>
          <View style={styles.backChevron} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Support & FAQ</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        {/* Search Card */}
        <View style={styles.card}>
          <Text style={styles.helpHeading}>How can we help you?</Text>
          <Text style={styles.helpSub}>
            Find answers or get help from our support team.
          </Text>

          <View style={styles.searchBox}>
            <SearchIcon />
            <TextInput
              style={styles.searchInput}
              value={query}
              onChangeText={setQuery}
              placeholder="Search your Query..."
              placeholderTextColor="#9CA3AF"
            />
          </View>
        </View>

        {/* FAQ Accordion Card */}
        <View style={styles.card}>
          {filteredFaqs.map((item, idx) => (
            <FAQItem
              key={item.id}
              question={item.question}
              answer={item.answer}
              expanded={expandedId === item.id}
              onToggle={() =>
                setExpandedId(prev => (prev === item.id ? null : item.id))
              }
              isLast={idx === filteredFaqs.length - 1}
            />
          ))}
        </View>

        {/* Bottom Support Card */}
        <View style={styles.card}>
          <View style={styles.supportTitleRow}>
            <HeadphoneIcon />
            <Text style={styles.stillHelpTitle}>Still need help?</Text>
          </View>

          <Text style={styles.stillHelpSub}>
            Our support team is here to help with account, payment and delivery
            issues.
          </Text>

          {supportMessage ? (
            <Text style={styles.supportNotice}>{supportMessage}</Text>
          ) : null}

          <TouchableOpacity
            style={styles.contactBtn}
            onPress={() =>
              setSupportMessage('Support request queued. A specialist will reach out.')
            }
            activeOpacity={0.85}>
            <Text style={styles.contactBtnText}>Contact Support</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: EARNINGS_COLORS.bg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backBtn: {
    padding: 6,
    marginRight: 8,
  },
  backChevron: {
    width: 10,
    height: 10,
    borderLeftWidth: 2,
    borderBottomWidth: 2,
    borderColor: EARNINGS_COLORS.textPrimary,
    transform: [{ rotate: '45deg' }],
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: EARNINGS_COLORS.textPrimary,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
    gap: 14,
  },
  card: {
    backgroundColor: EARNINGS_COLORS.white,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: EARNINGS_COLORS.border,
  },
  helpHeading: {
    fontSize: 16,
    fontWeight: '600',
    color: EARNINGS_COLORS.textPrimary,
    marginBottom: 4,
  },
  helpSub: {
    fontSize: 13,
    color: EARNINGS_COLORS.textSecondary,
    marginBottom: 14,
  },
  searchBox: {
    height: 44,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#D6D9DF',
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchIconWrap: {
    width: 16,
    height: 16,
    marginRight: 10,
    position: 'relative',
  },
  searchCircle: {
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 1.6,
    borderColor: EARNINGS_COLORS.textPrimary,
  },
  searchHandle: {
    position: 'absolute',
    right: 1,
    bottom: 1,
    width: 6,
    height: 1.6,
    backgroundColor: EARNINGS_COLORS.textPrimary,
    transform: [{ rotate: '45deg' }],
  },
  searchInput: {
    flex: 1,
    fontSize: 13.5,
    color: EARNINGS_COLORS.textPrimary,
  },
  supportTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  headphoneWrap: {
    width: 18,
    height: 16,
    alignItems: 'center',
    justifyContent: 'space-between',
    marginRight: 8,
  },
  headphoneArc: {
    width: 14,
    height: 8,
    borderTopLeftRadius: 7,
    borderTopRightRadius: 7,
    borderWidth: 1.8,
    borderBottomWidth: 0,
    borderColor: EARNINGS_COLORS.coral,
  },
  headphoneCups: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 16,
    marginTop: -2,
  },
  cup: {
    width: 4,
    height: 7,
    borderRadius: 2,
    backgroundColor: EARNINGS_COLORS.coral,
  },
  stillHelpTitle: {
    fontSize: 15.5,
    fontWeight: '600',
    color: EARNINGS_COLORS.textPrimary,
  },
  stillHelpSub: {
    fontSize: 13,
    lineHeight: 19,
    color: EARNINGS_COLORS.textSecondary,
    marginBottom: 14,
  },
  supportNotice: {
    fontSize: 12.5,
    fontWeight: '600',
    color: EARNINGS_COLORS.paidText,
    marginBottom: 10,
  },
  contactBtn: {
    height: 46,
    borderRadius: 12,
    backgroundColor: EARNINGS_COLORS.coral,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contactBtnText: {
    fontSize: 15,
    fontWeight: '600',
    color: EARNINGS_COLORS.white,
  },
});

export default SupportFAQScreen;
