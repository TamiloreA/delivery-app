import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Image, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Feather } from '@expo/vector-icons';
import BottomNavigation from '../components/BottomNavigation';

const ORDERS = [
  {
    id: '1',
    title: 'Burger Bang',
    price: '$8.20',
    bgColor: '#CDE5A7',
    icon: '🍔',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=400&auto=format&fit=crop',
    discount: '40%',
    deliveryPerson: {
      name: 'Alice Johnson',
      role: 'Delivery Man',
      avatar: 'https://i.pravatar.cc/150?img=47',
    }
  },
  {
    id: '2',
    title: 'Pizza Margarita',
    price: '$8.10',
    bgColor: '#A0C6E1',
    icon: '🍕',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=400&auto=format&fit=crop',
    deliveryPerson: {
      name: 'Jack Carter',
      role: 'Delivery Man',
      avatar: 'https://i.pravatar.cc/150?img=11',
    }
  }
];

interface OrdersScreenProps {
  onNavigate?: (screen: string) => void;
  onBack?: () => void;
}

function Starburst() {
  return (
    <View style={styles.starburstContainer}>
      {[0, 45, 90, 135].map((deg) => (
        <View
          key={deg}
          style={[
            styles.starburstArm,
            { transform: [{ rotate: `${deg}deg` }] },
          ]}
        />
      ))}
    </View>
  );
}

export default function OrdersScreen({ onNavigate, onBack }: OrdersScreenProps) {
  const [activeNav, setActiveNav] = useState('cart');

  const handleNavChange = (tabId: string) => {
    setActiveNav(tabId);
    if (tabId === 'home' && onNavigate) {
      onNavigate('home');
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      
      <SafeAreaView style={{ flex: 1 }}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.headerButton} onPress={onBack || (() => onNavigate?.('home'))}>
            <Feather name="chevron-left" size={22} color="#1A1A1A" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Orders</Text>
          <TouchableOpacity style={styles.headerButton}>
            <Feather name="more-vertical" size={22} color="#1A1A1A" />
          </TouchableOpacity>
        </View>

        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {ORDERS.map((order) => (
            <View key={order.id} style={[styles.orderCard, { backgroundColor: order.bgColor }]}>
              {/* Background decorative shapes */}
              <View style={[styles.decorCircle, { top: 60, right: -30, width: 140, height: 140 }]} />
              <View style={[styles.decorCircle, { bottom: 100, left: -40, width: 120, height: 120 }]} />

              {/* Top Row: Icon, Title, Price */}
              <View style={styles.cardHeader}>
                <View style={styles.cardHeaderLeft}>
                  <View style={styles.iconCircle}>
                    <Text style={styles.iconText}>{order.icon}</Text>
                  </View>
                  <Text style={styles.cardTitle}>{order.title}</Text>
                </View>
                <View style={styles.pricePill}>
                  <Text style={styles.priceText}>{order.price}</Text>
                </View>
              </View>

              {/* Center Image */}
              <View style={styles.imageContainer}>
                {order.discount && (
                  <View style={styles.discountBadge}>
                    <Starburst />
                    <Text style={styles.discountText}>{order.discount}</Text>
                  </View>
                )}
                <Image source={{ uri: order.image }} style={styles.foodImage} />
              </View>

              {/* Bottom Row: Delivery Person Info & Actions */}
              <View style={styles.cardFooter}>
                <View style={styles.deliveryInfo}>
                  <Image source={{ uri: order.deliveryPerson.avatar }} style={styles.avatarImage} />
                  <View>
                    <Text style={styles.deliveryName}>{order.deliveryPerson.name}</Text>
                    <Text style={styles.deliveryRole}>{order.deliveryPerson.role}</Text>
                  </View>
                </View>
                <View style={styles.actionButtons}>
                  <TouchableOpacity style={styles.actionButton}>
                    <Feather name="message-square" size={18} color="#1A1A1A" />
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.actionButton}>
                    <Feather name="phone" size={18} color="#1A1A1A" />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))}
        </ScrollView>
      </SafeAreaView>

      <BottomNavigation activeTab={activeNav} onTabChange={handleNavChange} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: Platform.OS === 'android' ? 40 : 10,
    marginBottom: 20,
  },
  headerButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E5E5',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 140,
    gap: 20,
  },
  orderCard: {
    borderRadius: 40,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 16,
    overflow: 'hidden',
    position: 'relative',
  },
  decorCircle: {
    position: 'absolute',
    borderRadius: 999,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.25)',
    zIndex: 0,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 1,
  },
  cardHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconText: {
    fontSize: 20,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  pricePill: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
  },
  priceText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  imageContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 16,
    height: 200,
    zIndex: 1,
  },
  foodImage: {
    width: 240,
    height: 240,
    resizeMode: 'contain',
  },
  discountBadge: {
    position: 'absolute',
    left: 0,
    top: '30%',
    width: 64,
    height: 64,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
  },
  starburstContainer: {
    position: 'absolute',
    width: 64,
    height: 64,
    justifyContent: 'center',
    alignItems: 'center',
  },
  starburstArm: {
    position: 'absolute',
    width: 64,
    height: 64,
    backgroundColor: '#FFFFFF',
    borderRadius: 4,
  },
  discountText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A1A',
    zIndex: 3,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 999,
    paddingVertical: 10,
    paddingHorizontal: 10,
    zIndex: 1,
  },
  deliveryInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatarImage: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  deliveryName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 2,
  },
  deliveryRole: {
    fontSize: 13,
    color: '#888888',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
