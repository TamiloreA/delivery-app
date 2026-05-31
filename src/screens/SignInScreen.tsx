import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform, Image, StyleSheet, Dimensions } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Feather, AntDesign } from '@expo/vector-icons';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export default function SignInScreen({ onBack, onSignUp, onSignIn }: { onBack?: () => void, onSignUp?: () => void, onSignIn?: () => void }) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      {/* Background Decorators */}
      <View style={[styles.circle, { width: 340, height: 340, borderColor: '#FFB84D', borderLeftColor: 'transparent', borderBottomColor: 'transparent', right: -150, top: '8%', transform: [{ rotate: '30deg' }] }]} />
      <View style={[styles.solidCircle, { width: 240, height: 240, backgroundColor: '#F6B44F', left: -120, bottom: -10 }]} />
      <View style={[styles.circle, { width: 300, height: 300, borderColor: '#4285F4', borderTopColor: 'transparent', borderRightColor: 'transparent', left: -180, bottom: 50, transform: [{ rotate: '-10deg' }] }]} />

      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView 
          contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 32, paddingTop: 60, paddingBottom: 40 }}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={onBack}>
              <Feather name="arrow-left" size={28} color="white" />
            </TouchableOpacity>
            <Text style={styles.helpText}>
              Trouble Logging In? <Text style={{ color: '#E85D2A' }}>Help</Text>
            </Text>
          </View>

          {/* Greeting */}
          <View style={{ marginTop: 48, marginBottom: 32, zIndex: 10 }}>
            <Text style={styles.greeting}>Welcome back. 👋</Text>
            <Text style={styles.greeting}>You've been missed!</Text>
          </View>

          {/* Input: Username */}
          <View style={styles.inputContainer}>
            <TextInput 
              placeholder="Phone, email, username"
              placeholderTextColor="#888888"
              style={styles.inputText}
              autoCapitalize="none"
            />
          </View>

          {/* Input: Password */}
          <View style={[styles.inputContainer, { flexDirection: 'row', alignItems: 'center', marginTop: 16 }]}>
            <TextInput 
              placeholder="•••••"
              placeholderTextColor="#888888"
              secureTextEntry={!showPassword}
              style={[styles.inputText, { flex: 1 }]}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <Feather name={showPassword ? "eye" : "eye-off"} size={22} color="#555555" />
            </TouchableOpacity>
          </View>

          {/* Sign In Button */}
          <TouchableOpacity style={styles.signInButton} activeOpacity={0.9} onPress={onSignIn}>
            <Text style={styles.signInText}>Sign In</Text>
          </TouchableOpacity>

          {/* Social Login */}
          <View style={{ alignItems: 'center', zIndex: 10, flex: 1, width: '100%' }}>
            <Text style={styles.orText}>Or Sign in using</Text>
            
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 24 }}>
              {/* Apple */}
              <TouchableOpacity style={styles.socialButton}>
                <AntDesign name="apple" size={32} color="white" />
              </TouchableOpacity>

              {/* Google */}
              <TouchableOpacity style={[styles.socialButton, { borderColor: '#FFC107' }]}>
                <Text style={{ fontSize: 34, fontWeight: '900', color: '#4285F4' }}>G</Text>
              </TouchableOpacity>

              {/* Avatar / Passkey */}
              <TouchableOpacity style={styles.avatarButton}>
                <Image 
                  source={{ uri: 'https://i.pravatar.cc/150?img=47' }}
                  style={{ width: 72, height: 72, borderRadius: 36 }}
                  resizeMode="cover"
                />
                <View style={{ position: 'absolute', right: 0, bottom: 0 }}>
                  <Feather name="plus-circle" size={24} color="white" />
                </View>
              </TouchableOpacity>
            </View>

            {/* Context Links */}
            <View style={{ flex: 1, justifyContent: 'flex-end', paddingBottom: 20, alignItems: 'center', gap: 16 }}>
              <TouchableOpacity onPress={onSignUp}>
                <Text style={styles.guestText}>Don't have an account? <Text style={{ color: '#FFFFFF', fontWeight: 'bold', textDecorationLine: 'none' }}>Sign Up</Text></Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0A',
  },
  circle: {
    position: 'absolute',
    borderRadius: 999,
    borderWidth: 2,
  },
  solidCircle: {
    position: 'absolute',
    borderRadius: 999,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    zIndex: 10,
    marginBottom: 25,
  },
  helpText: {
    color: '#888888',
    fontSize: 14,
    fontWeight: '500',
  },
  greeting: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: '400',
    lineHeight: 46,
  },
  inputContainer: {
    width: '100%',
    backgroundColor: '#18181A',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#333333',
    paddingHorizontal: 20,
    paddingVertical: 18,
    zIndex: 10,
  },
  inputText: {
    color: '#FFFFFF',
    fontSize: 17,
    letterSpacing: 0,
  },
  signInButton: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 28,
    marginBottom: 40,
    zIndex: 10,
  },
  signInText: {
    color: '#1A1A1A',
    fontSize: 19,
    fontWeight: '700',
  },
  orText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 28,
  },
  socialButton: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 1.5,
    borderColor: '#555555',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#000000',
  },
  avatarButton: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#8A2BE2',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  guestText: {
    color: '#888888',
    fontSize: 16,
    textDecorationLine: 'underline',
  },
});
