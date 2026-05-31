import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform, StyleSheet, Dimensions, Modal, FlatList } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Feather } from '@expo/vector-icons';

const COUNTRIES = [
  { code: '+1', flag: '🇺🇸', name: 'United States' },
  { code: '+44', flag: '🇬🇧', name: 'United Kingdom' },
  { code: '+91', flag: '🇮🇳', name: 'India' },
  { code: '+234', flag: '🇳🇬', name: 'Nigeria' },
  { code: '+61', flag: '🇦🇺', name: 'Australia' },
  { code: '+1', flag: '🇨🇦', name: 'Canada' },
  { code: '+49', flag: '🇩🇪', name: 'Germany' },
  { code: '+33', flag: '🇫🇷', name: 'France' },
];

export default function SignUpScreen({ onBack, onComplete }: { onBack?: () => void, onComplete?: () => void }) {
  const [step, setStep] = useState<'phone' | 'verify'>('phone');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [selectedCountry, setSelectedCountry] = useState(COUNTRIES[0]);
  const [isDrawerVisible, setIsDrawerVisible] = useState(false);

  const handleNextStep = () => {
    if (step === 'phone') {
      setStep('verify');
    } else {
      if (onComplete) onComplete();
    }
  };

  const handleBack = () => {
    if (step === 'verify') {
      setStep('phone');
    } else if (onBack) {
      onBack();
    }
  };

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
            <TouchableOpacity onPress={handleBack}>
              <Feather name="arrow-left" size={28} color="white" />
            </TouchableOpacity>
            <Text style={styles.helpText}>
              Need Support? <Text style={{ color: '#E85D2A' }}>Help</Text>
            </Text>
          </View>

          {/* Dynamic Content based on Step */}
          {step === 'phone' ? (
            <>
              {/* Greeting */}
              <View style={{ marginTop: 48, marginBottom: 32, zIndex: 10 }}>
                <Text style={styles.greeting}>Create account. ✨</Text>
                <Text style={styles.greeting}>Enter your phone number</Text>
              </View>

              {/* Input: Phone */}
              <View style={[styles.inputContainer, { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16 }]}>
                <TouchableOpacity 
                   style={{ flexDirection: 'row', alignItems: 'center', paddingRight: 12 }} 
                   onPress={() => setIsDrawerVisible(true)}
                >
                  <Text style={{ fontSize: 24, marginRight: 6 }}>{selectedCountry.flag}</Text>
                  <Text style={{ color: '#FFFFFF', fontSize: 17, fontWeight: '500', marginRight: 4 }}>{selectedCountry.code}</Text>
                  <Feather name="chevron-down" size={16} color="#888888" />
                </TouchableOpacity>
                <View style={{ width: 1, height: 24, backgroundColor: '#333333', marginRight: 12 }} />
                <TextInput 
                  placeholder="(555) 123-4567"
                  placeholderTextColor="#888888"
                  style={[styles.inputText, { flex: 1 }]}
                  keyboardType="phone-pad"
                  value={phoneNumber}
                  onChangeText={setPhoneNumber}
                />
              </View>

              {/* Action Button */}
              <TouchableOpacity style={styles.primaryButton} activeOpacity={0.9} onPress={handleNextStep}>
                <Text style={styles.primaryButtonText}>Send Code</Text>
              </TouchableOpacity>
            </>
          ) : (
            <>
              {/* Greeting */}
              <View style={{ marginTop: 48, marginBottom: 32, zIndex: 10 }}>
                <Text style={styles.greeting}>Verify number. 🔐</Text>
                <Text style={[styles.greeting, { fontSize: 20, marginTop: 12, lineHeight: 28 }]}>Enter the code sent to{'\n'}{phoneNumber || 'your phone'}</Text>
              </View>

              {/* Input: OTP */}
              <View style={[styles.inputContainer, { alignItems: 'center' }]}>
                <TextInput 
                  placeholder="••••••"
                  placeholderTextColor="#888888"
                  style={[styles.inputText, { fontSize: 28, letterSpacing: 18, textAlign: 'center', marginLeft: 18 }]}
                  keyboardType="number-pad"
                  maxLength={6}
                  value={otp}
                  onChangeText={setOtp}
                />
              </View>

              {/* Action Button */}
              <TouchableOpacity style={styles.primaryButton} activeOpacity={0.9} onPress={handleNextStep}>
                <Text style={styles.primaryButtonText}>Verify & Continue</Text>
              </TouchableOpacity>

              {/* Resend Link */}
              <View style={{ alignItems: 'center', marginTop: 24 }}>
                <TouchableOpacity>
                  <Text style={styles.resendText}>Didn't receive a code? <Text style={{ color: '#E85D2A', textDecorationLine: 'none', fontWeight: 'bold' }}>Resend</Text></Text>
                </TouchableOpacity>
              </View>
            </>
          )}

          {/* Sign In Link (common to both steps, pushes to bottom) */}
          <View style={{ flex: 1, justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 20 }}>
            <TouchableOpacity onPress={onBack}>
              <Text style={styles.footerText}>Already have an account? <Text style={{ color: '#FFFFFF', fontWeight: 'bold' }}>Sign In</Text></Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Country Code Drawer Modal */}
      <Modal
        visible={isDrawerVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setIsDrawerVisible(false)}
      >
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
          <TouchableOpacity 
            style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.6)' }} 
            activeOpacity={1} 
            onPress={() => setIsDrawerVisible(false)}
          />
          <View style={styles.drawerContainer}>
            <View style={styles.drawerHandle} />
            <Text style={styles.drawerTitle}>Select Country</Text>
            <FlatList 
              data={COUNTRIES}
              keyExtractor={(item, index) => item.code + index}
              renderItem={({ item }) => (
                <TouchableOpacity 
                  style={styles.drawerItem}
                  onPress={() => {
                    setSelectedCountry(item);
                    setIsDrawerVisible(false);
                  }}
                >
                  <Text style={{ fontSize: 24, marginRight: 16 }}>{item.flag}</Text>
                  <Text style={{ color: '#FFFFFF', fontSize: 18, flex: 1 }}>{item.name}</Text>
                  <Text style={{ color: '#888888', fontSize: 16 }}>{item.code}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </KeyboardAvoidingView>
      </Modal>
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
  },
  helpText: {
    color: '#888888',
    fontSize: 14,
    fontWeight: '500',
  },
  greeting: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: '500',
    lineHeight: 44,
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
    marginBottom: 30,
  },
  inputText: {
    color: '#FFFFFF',
    fontSize: 17,
  },
  primaryButton: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    zIndex: 10,
  },
  primaryButtonText: {
    color: '#1A1A1A',
    fontSize: 19,
    fontWeight: '700',
  },
  resendText: {
    color: '#888888',
    fontSize: 16,
  },
  footerText: {
    color: '#888888',
    fontSize: 16,
  },
  drawerContainer: {
    backgroundColor: '#18181A',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 24,
    paddingBottom: Platform.OS === 'ios' ? 40 : 24,
    maxHeight: '70%',
  },
  drawerHandle: {
    width: 40,
    height: 4,
    backgroundColor: '#333333',
    borderRadius: 2,
    alignSelf: 'center',
    marginTop: 12,
    marginBottom: 20,
  },
  drawerTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 16,
  },
  drawerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#252525',
  },
});
