import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Animated,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../../constants/theme';
import Button from '../../components/Button';

const OTP_LENGTH = 6;

export default function OTPScreen({ navigation, route }) {
  const email = route?.params?.email || 'your email';
  const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(''));
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const inputRefs = useRef([]);
  const shakeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer((t) => t - 1), 1000);
      return () => clearInterval(interval);
    } else {
      setCanResend(true);
    }
  }, [timer]);

  const handleChange = (value, index) => {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e, index) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
      const newOtp = [...otp];
      newOtp[index - 1] = '';
      setOtp(newOtp);
    }
  };

  const handleVerify = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigation.replace('Main');
    }, 1500);
  };

  const handleResend = () => {
    setTimer(60);
    setCanResend(false);
    setOtp(Array(OTP_LENGTH).fill(''));
    inputRefs.current[0]?.focus();
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const isComplete = otp.every((d) => d !== '');

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {/* Back */}
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backBtn}
        >
          <Ionicons name="arrow-back" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>

        {/* Icon */}
        <View style={styles.iconSection}>
          <LinearGradient
            colors={[COLORS.primaryGradientStart, COLORS.primaryGradientEnd]}
            style={styles.iconBg}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Ionicons name="shield-checkmark" size={48} color={COLORS.white} />
          </LinearGradient>
        </View>

        {/* Title */}
        <Text style={styles.title}>Verify Your Email 🔑</Text>
        <Text style={styles.subtitle}>
          We've sent a {OTP_LENGTH}-digit verification code to{'\n'}
          <Text style={{ fontWeight: '700', color: COLORS.textPrimary }}>{email}</Text>
        </Text>

        {/* OTP Inputs */}
        <Animated.View
          style={[
            styles.otpRow,
            {
              transform: [{
                translateX: shakeAnim.interpolate({
                  inputRange: [0, 0.25, 0.5, 0.75, 1],
                  outputRange: [0, -10, 10, -10, 0],
                }),
              }],
            },
          ]}
        >
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => (inputRefs.current[index] = ref)}
              style={[
                styles.otpInput,
                digit ? styles.otpInputFilled : {},
              ]}
              value={digit}
              onChangeText={(v) => handleChange(v, index)}
              onKeyPress={(e) => handleKeyPress(e, index)}
              keyboardType="number-pad"
              maxLength={1}
              selectTextOnFocus
            />
          ))}
        </Animated.View>

        {/* Timer */}
        <View style={styles.timerSection}>
          {canResend ? (
            <TouchableOpacity onPress={handleResend}>
              <Text style={styles.resendText}>Resend Code</Text>
            </TouchableOpacity>
          ) : (
            <Text style={styles.timerText}>
              Resend code in{' '}
              <Text style={{ color: COLORS.primary, fontWeight: '700' }}>
                {formatTime(timer)}
              </Text>
            </Text>
          )}
        </View>

        {/* Verify Button */}
        <Button
          title="Verify & Continue"
          onPress={handleVerify}
          loading={loading}
          disabled={!isComplete}
          icon="checkmark-circle-outline"
          style={{ marginTop: SPACING.xxl }}
        />

        {/* Change Email */}
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.changeEmailBtn}
        >
          <Text style={styles.changeEmailText}>Wrong email? Change it</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  content: {
    flex: 1,
    paddingHorizontal: SPACING.xxl,
    paddingTop: 60,
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.xxl,
  },
  iconSection: {
    alignItems: 'center',
    marginBottom: SPACING.xxl,
  },
  iconBg: {
    width: 100,
    height: 100,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.glow,
  },
  title: {
    ...FONTS.h2,
    textAlign: 'center',
    marginBottom: SPACING.md,
  },
  subtitle: {
    ...FONTS.body,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    marginTop: SPACING.xxxl,
  },
  otpInput: {
    width: 48,
    height: 56,
    borderRadius: RADIUS.lg,
    borderWidth: 2,
    borderColor: COLORS.border,
    backgroundColor: COLORS.background,
    textAlign: 'center',
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  otpInputFilled: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryLight + '30',
  },
  timerSection: {
    alignItems: 'center',
    marginTop: SPACING.xl,
  },
  timerText: {
    ...FONTS.bodySmall,
  },
  resendText: {
    ...FONTS.buttonSmall,
    color: COLORS.primary,
  },
  changeEmailBtn: {
    alignItems: 'center',
    marginTop: SPACING.xl,
  },
  changeEmailText: {
    ...FONTS.bodySmall,
    color: COLORS.textTertiary,
    textDecorationLine: 'underline',
  },
});
