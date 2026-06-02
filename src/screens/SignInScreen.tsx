import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Feather } from '@expo/vector-icons';
import Svg, { Path, Circle } from 'react-native-svg';

/* ------------------------------------------------------------------
   INDIVIDUAL DECOR COMPONENTS — position them however you like
   Just change the `style` prop on each one below (top, left, right, bottom)
   ------------------------------------------------------------------ */

function DecorCurve({ d, color, width = 300, height = 300, strokeWidth = 2.5, style }: {
  d: string;
  color: string;
  width?: number;
  height?: number;
  strokeWidth?: number;
  style?: any;
}) {
  return (
    <View style={[{ position: 'absolute' }, style]} pointerEvents="none">
      <Svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <Path
          d={d}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
        />
      </Svg>
    </View>
  );
}

function DecorDot({ color = '#F6D6A8', size = 12, style }: {
  color?: string;
  size?: number;
  style?: any;
}) {
  return (
    <View style={[{ position: 'absolute', width: size, height: size, borderRadius: size / 2, backgroundColor: color }, style]} pointerEvents="none" />
  );
}

export default function SignInScreen({
  onBack,
  onSignUp,
  onSignIn,
}: {
  onBack?: () => void;
  onSignUp?: () => void;
  onSignIn?: () => void;
}) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      {/* BACKGROUND DECOR — tweak top / left / right / bottom to move each piece */}
      <View style={styles.decorContainer} pointerEvents="none">
        {/* Top blue curve */}
        <DecorCurve
          d="M 10 90 C 80 10 170 50 220 140 C 250 200 210 250 160 230 C 120 210 100 160 90 120"
          color="#A0C6E1"
          width={300}
          height={300}
          strokeWidth={2}
          style={{ top: 120, right: 20 }}
        />

        {/* Top-right dot */}
        <DecorDot
          color="#F6D6A8"
          size={12}
          style={{ top: 180, right: 50 }}
        />

        {/* Middle red wavy curve */}
        <DecorCurve
          d="M -20 80 C 60 10 120 30 160 100 C 200 170 240 120 280 140 C 320 160 360 180 420 230"
          color="#F4B3B3"
          width={450}
          height={280}
          strokeWidth={2}
          style={{ top: 360, left: -20 }}
        />

        {/* Middle-left dot */}
        <DecorDot
          color="#F6D6A8"
          size={12}
          style={{ top: 450, left: 80 }}
        />

        {/* Bottom red curve (arch down) */}
        <DecorCurve
          d="M 10 40 Q 90 180 190 100"
          color="#F4B3B3"
          width={220}
          height={200}
          strokeWidth={2}
          style={{ bottom: 120, left: 80 }}
        />

        {/* Bottom red curve (peak) */}
        <DecorCurve
          d="M 10 100 C 50 50 70 100 90 170 C 110 230 130 210 150 190"
          color="#F4B3B3"
          width={180}
          height={240}
          strokeWidth={2}
          style={{ bottom: 80, right: 20 }}
        />
      </View>

      <SafeAreaView style={{ flex: 1, zIndex: 1 }}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={{ flex: 1 }}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {/* Header */}
            <View style={styles.header}>
              <TouchableOpacity onPress={onBack} style={styles.backBtn}>
                <Feather name="arrow-left" size={24} color="#1A1A1A" />
              </TouchableOpacity>
              <Text style={styles.headerTitle}>Sign In</Text>
            </View>

            {/* Title */}
            <View style={styles.titleWrap}>
              <Text style={styles.title}>Welcome Back</Text>
              <Text style={styles.subtitle}>Sign in to continue</Text>
            </View>

            {/* Inputs */}
            <View style={styles.input}>
              <TextInput
                placeholder="Email"
                placeholderTextColor="#AAAAAA"
                style={styles.inputText}
                autoCapitalize="none"
                keyboardType="email-address"
              />
            </View>

            <View style={[styles.input, { marginTop: 16, flexDirection: 'row', alignItems: 'center' }]}>
              <TextInput
                placeholder="Password"
                placeholderTextColor="#AAAAAA"
                secureTextEntry={!showPassword}
                style={[styles.inputText, { flex: 1 }]}
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Feather name={showPassword ? 'eye' : 'eye-off'} size={20} color="#AAAAAA" />
              </TouchableOpacity>
            </View>

            {/* Forgot password */}
            <TouchableOpacity style={{ alignSelf: 'flex-end', marginTop: 14 }}>
              <Text style={styles.forgotText}>Forgot password?</Text>
            </TouchableOpacity>

            {/* Sign In Button */}
            <TouchableOpacity style={styles.signInBtn} activeOpacity={0.85} onPress={onSignIn}>
              <Text style={styles.signInBtnText}>Sign In</Text>
            </TouchableOpacity>

            {/* Divider */}
            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>Or continue with</Text>
              <View style={styles.dividerLine} />
            </View>

            {/* Social Buttons */}
            <TouchableOpacity style={styles.socialBtn} activeOpacity={0.8}>
              <AppleIcon />
              <Text style={styles.socialBtnText}>Continue with Apple</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.socialBtn, { marginTop: 14 }]} activeOpacity={0.8}>
              <GoogleIcon />
              <Text style={styles.socialBtnText}>Continue with Google</Text>
            </TouchableOpacity>

            {/* Sign Up Link */}
            <View style={styles.footer}>
              <Text style={styles.footerText}>Don't have an account? </Text>
              <TouchableOpacity onPress={onSignUp}>
                <Text style={styles.footerLink}>Sign Up</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

function AppleIcon() {
  return (
    <View style={{ width: 20, height: 24, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 22, fontWeight: '700', color: '#000000' }}></Text>
    </View>
  );
}

function GoogleIcon() {
  return (
    <View style={{ width: 20, height: 20, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#4285F4' }}>G</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  decorContainer: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 0,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 28,
    paddingTop: Platform.OS === 'android' ? 10 : 0,
    paddingBottom: 40,
    zIndex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 40,
  },
  backBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  titleWrap: {
    marginBottom: 48,
  },
  title: {
    fontSize: 36,
    fontWeight: '800',
    color: '#000000',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 17,
    color: '#888888',
    marginTop: 8,
  },
  input: {
    width: '100%',
    backgroundColor: '#F5F5F5',
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 18,
    borderWidth: 1,
    borderColor: '#E5E5E5',
  },
  inputText: {
    color: '#1A1A1A',
    fontSize: 16,
  },
  forgotText: {
    fontSize: 15,
    color: '#1A1A1A',
    fontWeight: '500',
  },
  signInBtn: {
    width: '100%',
    backgroundColor: '#000000',
    borderRadius: 999,
    paddingVertical: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 28,
  },
  signInBtnText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '600',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 32,
    marginBottom: 32,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E5E5E5',
  },
  dividerText: {
    fontSize: 14,
    color: '#AAAAAA',
    marginHorizontal: 14,
  },
  socialBtn: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    borderRadius: 999,
    borderWidth: 1.2,
    borderColor: '#E5E5E5',
    gap: 10,
    backgroundColor: '#FFFFFF',
  },
  socialBtnText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1A1A1A',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 'auto',
    paddingTop: 32,
  },
  footerText: {
    fontSize: 15,
    color: '#888888',
  },
  footerLink: {
    fontSize: 15,
    color: '#1A1A1A',
    fontWeight: '700',
  },
});
