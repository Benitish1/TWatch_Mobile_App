import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../../constants/theme';
import Button from '../../components/Button';
import Input from '../../components/Input';

const { height } = Dimensions.get('window');

export default function ForgotPasswordScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSendReset = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 1500);
  };

  return (
    <View style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <View style={styles.content}>
          {/* Back Button */}
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backBtn}
          >
            <Ionicons name="arrow-back" size={24} color={COLORS.textPrimary} />
          </TouchableOpacity>

          {/* Icon */}
          <View style={styles.iconSection}>
            <LinearGradient
              colors={sent ? ['#4CAF50', '#2E7D32'] : [COLORS.primaryGradientStart, COLORS.primaryGradientEnd]}
              style={styles.iconBg}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Ionicons
                name={sent ? 'checkmark-circle' : 'key'}
                size={48}
                color={COLORS.white}
              />
            </LinearGradient>
          </View>

          {sent ? (
            // Success State
            <View style={styles.sentSection}>
              <Text style={styles.title}>Check Your Email 📩</Text>
              <Text style={styles.subtitle}>
                We've sent a password reset link to{'\n'}
                <Text style={{ fontWeight: '700', color: COLORS.textPrimary }}>{email}</Text>
              </Text>
              <Text style={[styles.subtitle, { marginTop: SPACING.lg }]}>
                Didn't receive the email? Check your spam folder or try again.
              </Text>

              <Button
                title="Open Email App"
                onPress={() => {}}
                icon="mail-open-outline"
                style={{ marginTop: SPACING.xxxl }}
              />
              <Button
                title="Resend Email"
                onPress={() => { setSent(false); }}
                variant="outline"
                icon="refresh-outline"
                style={{ marginTop: SPACING.md }}
              />
              <Button
                title="Back to Login"
                onPress={() => navigation.navigate('Login')}
                variant="ghost"
                icon="arrow-back"
                style={{ marginTop: SPACING.sm }}
              />
            </View>
          ) : (
            // Input State
            <View style={styles.inputSection}>
              <Text style={styles.title}>Forgot Password? 🔐</Text>
              <Text style={styles.subtitle}>
                No worries! Enter your email address and we'll send you a link to reset your password.
              </Text>

              <Input
                label="Email Address"
                placeholder="Enter your registered email"
                value={email}
                onChangeText={setEmail}
                icon="mail-outline"
                keyboardType="email-address"
                style={{ marginTop: SPACING.xxl }}
              />

              <Button
                title="Send Reset Link"
                onPress={handleSendReset}
                loading={loading}
                icon="send-outline"
                style={{ marginTop: SPACING.lg }}
              />

              <TouchableOpacity
                onPress={() => navigation.goBack()}
                style={styles.backToLogin}
              >
                <Ionicons name="arrow-back" size={16} color={COLORS.primary} />
                <Text style={styles.backToLoginText}>Back to Login</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </KeyboardAvoidingView>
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
    marginBottom: SPACING.xxxl,
  },
  iconBg: {
    width: 110,
    height: 110,
    borderRadius: 32,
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
  inputSection: {},
  sentSection: {
    alignItems: 'center',
  },
  backToLogin: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: SPACING.xxl,
  },
  backToLoginText: {
    ...FONTS.buttonSmall,
    color: COLORS.primary,
    marginLeft: SPACING.sm,
  },
});
