import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { Feather } from '@expo/vector-icons';

const NAV_ITEMS = [
  { id: 'home', icon: 'home', label: 'Home' },
  { id: 'cart', icon: 'shopping-cart', label: 'Orders' },
  { id: 'search', icon: 'search', label: 'Search' },
  { id: 'bookmark', icon: 'bookmark', label: 'Saved' },
  { id: 'profile', icon: 'user', label: 'Profile' },
];

interface BottomNavigationProps {
  activeTab: string;
  onTabChange: (tabId: string) => void;
}

export default function BottomNavigation({ activeTab, onTabChange }: BottomNavigationProps) {
  return (
    <View style={styles.container}>
      {NAV_ITEMS.map((item) => {
        const isActive = activeTab === item.id;

        return (
          <TouchableOpacity
            key={item.id}
            style={[styles.navItem, isActive && styles.navItemActive]}
            onPress={() => onTabChange(item.id)}
            activeOpacity={0.7}
          >
            <View style={[styles.iconWrapper, !isActive && styles.iconWrapperInactive]}>
              <Feather
                name={item.icon as any}
                size={20}
                color={isActive ? '#1A1A1A' : '#FFFFFF'}
              />
            </View>
            {isActive && (
              <Text style={styles.label}>{item.label}</Text>
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 40 : 20,
    left: 24,
    right: 24,
    height: 72,
    backgroundColor: '#0A0A0A',
    borderRadius: 999,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
    gap: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
  },
  navItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 6,
    borderRadius: 999,
  },
  navItemActive: {
    backgroundColor: '#FFFFFF',
    paddingRight: 16,
  },
  iconWrapper: {
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconWrapperInactive: {
    backgroundColor: '#252525',
  },
  label: {
    marginLeft: 6,
    fontWeight: '600',
    fontSize: 14,
    color: '#1A1A1A',
  },
});
