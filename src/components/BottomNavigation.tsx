import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform, Animated } from 'react-native';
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
  const animatedValues = useRef(
    NAV_ITEMS.reduce((acc, item) => {
      acc[item.id] = {
        scale: new Animated.Value(item.id === activeTab ? 1 : 0),
        opacity: new Animated.Value(item.id === activeTab ? 1 : 0),
      };
      return acc;
    }, {} as Record<string, { scale: Animated.Value; opacity: Animated.Value }>)
  ).current;

  useEffect(() => {
    NAV_ITEMS.forEach((item) => {
      const isActive = item.id === activeTab;
      Animated.parallel([
        Animated.spring(animatedValues[item.id].scale, {
          toValue: isActive ? 1 : 0,
          useNativeDriver: true,
          friction: 8,
          tension: 60,
        }),
        Animated.timing(animatedValues[item.id].opacity, {
          toValue: isActive ? 1 : 0,
          duration: 180,
          useNativeDriver: true,
        }),
      ]).start();
    });
  }, [activeTab]);

  return (
    <View style={styles.container}>
      {NAV_ITEMS.map((item) => {
        const isActive = activeTab === item.id;

        return (
          <TouchableOpacity
            key={item.id}
            activeOpacity={0.8}
            onPress={() => onTabChange(item.id)}
            style={styles.itemContainer}
          >
            <View style={styles.itemInner}>
              {/* Inactive icon (always rendered, fades out when active) */}
              <Animated.View
                style={[
                  styles.iconWrapper,
                  {
                    opacity: isActive ? 0 : 1,
                    transform: [{ scale: isActive ? 0.8 : 1 }],
                  },
                ]}
              >
                <Feather
                  name={item.icon as any}
                  size={22}
                  color="#9CA3AF"
                />
              </Animated.View>

              {/* Active pill */}
              <Animated.View
                style={[
                  styles.activePill,
                  {
                    opacity: animatedValues[item.id].opacity,
                    transform: [{ scale: animatedValues[item.id].scale }],
                  },
                ]}
              >
                <Feather
                  name={item.icon as any}
                  size={20}
                  color="#1A1A1A"
                />
                <Text style={styles.label}>{item.label}</Text>
              </Animated.View>
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 30 : 20,
    left: 10,
    right: 10,
    height: 62,
    backgroundColor: '#0A0A0A',
    borderRadius: 999,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    paddingHorizontal: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 24,
    elevation: 10,
  },
  itemContainer: {
    width: 64,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemInner: {
    width: 64,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapper: {
    position: 'absolute',
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  activePill: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 44,
    paddingHorizontal: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 999,
    gap: 8,
  },
  label: {
    fontWeight: '700',
    fontSize: 13,
    color: '#1A1A1A',
  },
});
