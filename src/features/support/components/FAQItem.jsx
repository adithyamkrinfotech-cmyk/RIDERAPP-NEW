import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { EARNINGS_COLORS } from '../../earnings/services/earningsService';

const FAQItem = ({ question, answer, expanded = false, onToggle, isLast }) => {
  return (
    <View style={[styles.container, !isLast && styles.borderBottom]}>
      <TouchableOpacity
        style={styles.headerRow}
        onPress={onToggle}
        activeOpacity={0.75}>
        <Text style={styles.question}>{question}</Text>
        <View
          style={[
            styles.chevron,
            expanded ? styles.chevronUp : styles.chevronDown,
          ]}
        />
      </TouchableOpacity>
      {expanded ? <Text style={styles.answer}>{answer}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 14,
  },
  borderBottom: {
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  question: {
    flex: 1,
    fontSize: 14.5,
    fontWeight: '500',
    color: EARNINGS_COLORS.textPrimary,
    paddingRight: 12,
  },
  chevron: {
    width: 8,
    height: 8,
    borderRightWidth: 1.8,
    borderBottomWidth: 1.8,
    borderColor: EARNINGS_COLORS.textSecondary,
  },
  chevronDown: {
    transform: [{ rotate: '45deg' }, { translateY: -2 }],
  },
  chevronUp: {
    transform: [{ rotate: '-135deg' }, { translateY: -2 }],
  },
  answer: {
    marginTop: 10,
    fontSize: 13,
    lineHeight: 19,
    color: EARNINGS_COLORS.textSecondary,
  },
});

export default FAQItem;
