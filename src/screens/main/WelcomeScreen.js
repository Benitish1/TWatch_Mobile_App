import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../../constants/theme';
import Button from '../../components/Button';
import Input from '../../components/Input';

const { height } = Dimensions.get('window');

export default function WelcomeScreen({ navigation }) {
  const [contact, setContact] = useState('');

  return (
    <View style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <View style={styles.content}>
          {/* Logo and Header */}
          <View style={styles.headerSection}>
            <LinearGradient
              colors={[COLORS.primaryGradientStart, COLORS.primaryGradientEnd]}
              style={styles.logoBg}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Ionicons name="flash" size={42} color={COLORS.white} />
            </LinearGradient>

            <Text style={styles.title}>Welcome to TWatch</Text>
            <Text style={styles.subtitle}>
              Your partner in security essential{'\n'}infrastructure. Report incidents, track{'\n'}alerts and stay safe.
            </Text>
          </View>

          {/* Input Section */}
          <View style={styles.inputSection}>
            <Input
              placeholder="Phone number or Email"
              value={contact}
              onChangeText={setContact}
              icon="person-outline"
              keyboardType="email-address"
            />

            <Button
              title="Continue"
              onPress={() => navigation.navigate('Login')}
              style={{ marginTop: SPACING.sm }}
            />
          </View>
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
    justifyContent: 'space-between',
    paddingTop: height * 0.12,
    paddingBottom: SPACING.huge,
  },
  headerSection: {
    alignItems: 'center',
  },
  logoBg: {
    width: 80,
    height: 80,
    borderRadius: RADIUS.xxl,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.glow,
    marginBottom: SPACING.xxl,
  },
  title: {
    ...FONTS.h2,
    textAlign: 'center',
    marginBottom: SPACING.lg,
  },
  subtitle: {
    ...FONTS.body,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
  inputSection: {
    marginTop: 'auto',
  },
});
