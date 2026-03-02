import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, RADIUS, SHADOWS, SPACING } from '../constants/theme';

const VARIANTS = {
  primary: {
    bg: COLORS.primary,
    text: COLORS.white,
    border: 'transparent',
    shadow: SHADOWS.glow,
  },
  secondary: {
    bg: COLORS.primaryLight,
    text: COLORS.primaryDark,
    border: 'transparent',
    shadow: SHADOWS.small,
  },
  outline: {
    bg: 'transparent',
    text: COLORS.primary,
    border: COLORS.primary,
    shadow: {},
  },
  danger: {
    bg: COLORS.danger,
    text: COLORS.white,
    border: 'transparent',
    shadow: { ...SHADOWS.glow, shadowColor: COLORS.danger },
  },
  ghost: {
    bg: 'transparent',
    text: COLORS.primary,
    border: 'transparent',
    shadow: {},
  },
  white: {
    bg: COLORS.white,
    text: COLORS.textPrimary,
    border: COLORS.border,
    shadow: SHADOWS.small,
  },
};

export default function Button({
  title,
  onPress,
  variant = 'primary',
  icon,
  iconRight,
  loading = false,
  disabled = false,
  size = 'large',
  style,
  textStyle,
  fullWidth = true,
}) {
  const v = VARIANTS[variant] || VARIANTS.primary;
  const isSmall = size === 'small';

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.75}
      style={[
        styles.base,
        {
          backgroundColor: disabled ? COLORS.border : v.bg,
          borderColor: disabled ? COLORS.border : v.border,
          borderWidth: v.border !== 'transparent' ? 1.5 : 0,
          paddingVertical: isSmall ? SPACING.sm + 2 : SPACING.lg,
          paddingHorizontal: isSmall ? SPACING.lg : SPACING.xxl,
          alignSelf: fullWidth ? 'stretch' : 'flex-start',
        },
        v.shadow,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={v.text} size="small" />
      ) : (
        <View style={styles.content}>
          {icon && (
            <Ionicons
              name={icon}
              size={isSmall ? 16 : 20}
              color={disabled ? COLORS.textTertiary : v.text}
              style={{ marginRight: SPACING.sm }}
            />
          )}
          <Text
            style={[
              isSmall ? FONTS.buttonSmall : FONTS.button,
              {
                color: disabled ? COLORS.textTertiary : v.text,
              },
              textStyle,
            ]}
          >
            {title}
          </Text>
          {iconRight && (
            <Ionicons
              name={iconRight}
              size={isSmall ? 16 : 20}
              color={disabled ? COLORS.textTertiary : v.text}
              style={{ marginLeft: SPACING.sm }}
            />
          )}
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: RADIUS.lg,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
