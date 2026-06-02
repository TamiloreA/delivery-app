import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Dimensions, Image, FlatList, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import BottomNavigation from '../components/BottomNavigation';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const CATEGORIES = [
  { id: '1', name: 'Burger', icon: '🍔', bgColor: '#DCEDB9' },
  { id: '2', name: 'Pizza', icon: '🍕', bgColor: '#F4F4F4' },
  { id: '3', name: 'Meat', icon: '🍖', bgColor: '#F4F4F4' },
  { id: '4', name: 'Drink', icon: '🥤', bgColor: '#F4F4F4' },
];

const POPULAR_FOODS = [
  { id: '1', name: 'Burger', color: '#C7E8BA', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=400&auto=format&fit=crop' },
  { id: '2', name: 'Pizza', color: '#A9CDE7', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=400&auto=format&fit=crop' },
  { id: '3', name: 'Pasta', color: '#F8CECC', image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?q=80&w=400&auto=format&fit=crop' },
];

interface HomeScreenProps {
  onNavigate?: (screen: string) => void;
}

export default function HomeScreen({ onNavigate }: HomeScreenProps) {
  const [activeNav, setActiveNav] = useState('home');

  const handleNavChange = (tabId: string) => {
    setActiveNav(tabId);
    if (tabId === 'cart' && onNavigate) {
      onNavigate('orders');
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <Image 
              source={{ uri: 'https://i.pravatar.cc/150?img=11' }} 
              style={styles.avatar} 
            />
            
            <TouchableOpacity style={styles.locationSelector}>
              <Feather name="map-pin" size={18} color="#1A1A1A" />
              <Text style={styles.locationText}>New York</Text>
              <Feather name="chevron-down" size={18} color="#1A1A1A" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.cartButton}>
              <Feather name="shopping-cart" size={20} color="#1A1A1A" />
            </TouchableOpacity>
          </View>

          {/* Greeting */}
          <Text style={styles.greetingTitle}>
            Get Your Favorite{'\n'}Dishes Delivered Fresh
          </Text>

          {/* Search Bar */}
          <View style={styles.searchRow}>
            <View style={styles.searchInputContainer}>
              <Feather name="search" size={20} color="#888888" style={{ marginRight: 12 }} />
              <TextInput 
                placeholder="Search"
                placeholderTextColor="#888888"
                style={styles.searchInput}
              />
            </View>
            <TouchableOpacity style={styles.filterButton}>
              <Feather name="sliders" size={20} color="#1A1A1A" />
            </TouchableOpacity>
          </View>

          {/* Promotion Banner */}
          <View style={styles.promoContainer}>
            <LinearGradient
              colors={['#C5E8B7', '#F2E8A6']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.promoGradient}
            >
              <View style={styles.promoContent}>
                <Text style={styles.promoSubtitle}>Order a set With</Text>
                <Text style={styles.promoTitle}>40% discount</Text>
                <TouchableOpacity style={styles.promoButton}>
                  <Text style={styles.promoButtonText}>Order Now</Text>
                </TouchableOpacity>
              </View>
              {/* Promo Image overlaps slightly */}
              <Image 
                source={{ uri: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?q=80&w=400&auto=format&fit=crop' }} 
                style={styles.promoImage} 
              />
            </LinearGradient>
          </View>

          {/* Categories */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Category</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          
          <FlatList 
            horizontal
            showsHorizontalScrollIndicator={false}
            data={CATEGORIES}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ paddingHorizontal: 24, gap: 16 }}
            renderItem={({ item }) => (
              <TouchableOpacity style={[styles.categoryPill, { backgroundColor: item.bgColor }]}>
                <View style={styles.categoryIconCircle}>
                  <Text style={styles.categoryIcon}>{item.icon}</Text>
                </View>
                <Text style={styles.categoryName}>{item.name}</Text>
              </TouchableOpacity>
            )}
          />

          {/* Popular Food */}
          <View style={[styles.sectionHeader, { marginTop: 32 }]}>
            <Text style={styles.sectionTitle}>Popular Food</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>

          <FlatList 
            horizontal
            showsHorizontalScrollIndicator={false}
            data={POPULAR_FOODS}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ paddingHorizontal: 24, gap: 16 }}
            renderItem={({ item }) => (
              <View style={[styles.foodCard, { backgroundColor: item.color }]}>
                <Image source={{ uri: item.image }} style={styles.foodImage} />
                <View style={styles.foodCardFooter}>
                  <Text style={styles.foodCardName}>{item.name} <Feather name="arrow-right" size={14} color="#1A1A1A" /></Text>
                  <TouchableOpacity style={styles.foodAddButton}>
                    <Feather name="shopping-cart" size={16} color="white" />
                  </TouchableOpacity>
                </View>
              </View>
            )}
          />

        </ScrollView>
      </SafeAreaView>

      {/* Bottom Navigation Component */}
      <BottomNavigation activeTab={activeNav} onTabChange={handleNavChange} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  scrollContent: {
    flexGrow: 1,
    paddingTop: Platform.OS === 'android' ? 40 : 10,
    paddingBottom: 120, // Leave space for bottom nav
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 22,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  locationSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  locationText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  cartButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EFEFEF',
  },
  greetingTitle: {
    fontSize: 28,
    fontWeight: '500',
    color: '#1A1A1A',
    paddingHorizontal: 24,
    lineHeight: 40,
    marginBottom: 19,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 14, 
    padding: 2,  
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#EFEFEF',
    borderRadius: 999,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EFEFEF',
    borderRadius: 999,
    paddingHorizontal: 16,
    width: 180, // Explicitly limits width so it doesn't stretch and creates that white gap
    height: 48,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#1A1A1A',
    letterSpacing: 0,
  },
  filterButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EFEFEF',
  },
  promoContainer: {
    paddingHorizontal: 14,
    marginBottom: 19,
  },
  promoGradient: {
    borderRadius: 28,
    padding: 14,
    height: 140,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
  },
  promoContent: {
    flex: 1,
    zIndex: 10,
  },
  promoSubtitle: {
    fontSize: 16,
    color: '#1A1A1A',
    fontWeight: '400',
    marginBottom: 4,
  },
  promoTitle: {
    fontSize: 19,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 16,
  },
  promoButton: {
    backgroundColor: '#1A1A1A',
    borderRadius: 999,
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignSelf: 'flex-start',
  },
  promoButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  promoImage: {
    position: 'absolute',
    right: -40,
    top: 0,
    width: 240,
    height: 240,
    borderRadius: 120, // Circular mask for image
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  seeAllText: {
    fontSize: 15,
    color: '#888888',
  },
  categoryPill: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 999,
    paddingRight: 20,
    paddingLeft: 6,
    paddingVertical: 6,
    gap: 12,
  },
  categoryIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryIcon: {
    fontSize: 20,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1A1A1A',
  },
  foodCard: {
    width: 170,
    height: 200,
    borderRadius: 32,
    padding: 16,
    justifyContent: 'space-between',
  },
  foodImage: {
    width: 130,
    height: 130,
    borderRadius: 65,
    alignSelf: 'center',
    marginTop: -20, // Pull image up
  },
  foodCardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  foodCardName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  foodAddButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#2D2D2D',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
