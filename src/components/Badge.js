import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../constants/theme';

const STATUS_CONFIG = {
  'High Priority': {
    bg: COLORS.dangerLight,
    text: COLORS.danger,
    dot: COLORS.danger,
  },
  'Under Review': {
    bg: COLORS.warningLight,
    text: COLORS.warning,
    dot: COLORS.warning,
  },
  'Submitted': {
    bg: COLORS.infoLight,
    text: COLORS.primary,
    dot: COLORS.primary,
  },
  'Resolved': {
    bg: COLORS.successLight,
    text: COLORS.success,
    dot: COLORS.success,
  },
  'Rejected': {
    bg: '#F5F5F5',
    text: COLORS.textTertiary,
    dot: COLORS.textTertiary,
  },
  'Incident Update': {
    bg: COLORS.infoLight,
    text: COLORS.primary,
    dot: COLORS.primary,
  },
  'Urgent': {
    bg: COLORS.dangerLight,
    text: COLORS.danger,
    dot: COLORS.danger,
  },
  'Reported': {
    bg: COLORS.warningLight,
    text: '#E65100',
    dot: '#E65100',
  },
};

export default function Badge({ status, size = 'medium', style }) {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG['Submitted'];
  const isSmall = size === 'small';

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: config.bg,
          paddingHorizontal: isSmall ? SPACING.sm : SPACING.md,
          paddingVertical: isSmall ? 2 : SPACING.xs,
        },
        style,
      ]}
    >
      <View style={[styles.dot, { backgroundColor: config.dot }]} />
      <Text
        style={[
          styles.text,
          {
            color: config.text,
            fontSize: isSmall ? 10 : 12,
          },
        ]}
      >
        {status}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: RADIUS.full,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 5,
  },
  text: {
    fontWeight: '600',
  },
});
