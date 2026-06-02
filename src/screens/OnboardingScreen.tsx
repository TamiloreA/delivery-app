import React, { useRef, useState } from 'react';
import { View, Text, Image, TouchableOpacity, FlatList, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Feather } from '@expo/vector-icons';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

const SLIDES = [
  {
    id: '1',
    title: 'Create your\naccount',
    subtitle: 'Start to create goal with\nthese options or create your',
    background: require('../../assets/images/burger_background.png'),
  },
  {
    id: '2',
    title: 'Discover the\nbest food',
    subtitle: 'Find your favorite meals from\nthe comfort of your home',
    background: require('../../assets/images/shawarma_background.png'),
  },
  {
    id: '3',
    title: 'Fast and\neasy delivery',
    subtitle: 'Get your orders delivered\nlightning fast right to you',
    background: require('../../assets/images/pastry_background.png'),
  },
];

export default function OnboardingScreen({ onComplete }: { onComplete?: () => void }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const handleNext = () => {
    if (currentIndex < SLIDES.length - 1) {
      flatListRef.current?.scrollToIndex({
        index: currentIndex + 1,
        animated: true,
      });
    } else {
      if (onComplete) onComplete();
    }
  };

  const renderItem = ({ item }: { item: typeof SLIDES[0] }) => (
    <View style={{ width: SCREEN_WIDTH }} className="flex-1 items-center pt-8">
      
      {/* Top Decorators */}
      <View className="flex-row justify-between items-start w-full px-8 pb-4">
         <View className="bg-[#1A1A1A] w-[50px] h-[90px] rounded-[40px] justify-center items-center transform -rotate-[-45deg] shadow-lg ml-[-10px] mt-2 ml-2">
            <View className="absolute top-4 right-[28px] w-2.5 h-2.5 bg-white rounded-full" />
            <Text className="text-3xl mt-4 transform rotate-[-45deg]">👍</Text>
         </View>
         <Feather name="arrow-up-right" size={28} color="#1A1A1A" style={{ marginTop: 8 }} />
      </View>

      {/* Main Image Area with Geometric Decorators */}
      <View className="w-full h-[310px] justify-center items-center mt-[-20px]">
         
         {/* Hollow yellow circle offset left */}
         <View className="absolute border-[2px] border-yellow-400 w-[240px] h-[240px] rounded-full right-[220px] top-[40px]" />
         
         {/* Hollow blue circle offset right */}
         <View className="absolute border-[2px] border-blue-500 w-[220px] h-[220px] rounded-full left-[240px] top-[180px]" />
         
         {/* Solid orange circle offset right center */}
         <View className="absolute bg-[#E85D2A] w-[260px] h-[260px] rounded-full left-[100px] top-[50px] z-0" />
         
         {/* Central Circular Image */}
         <View className="bg-transparent rounded-full shadow-[0px_20px_40px_-15px_rgba(0,0,0,0.5)] z-10 p-2">
           <Image 
             source={item.background} 
             className="w-[280px] h-[280px] rounded-full overflow-hidden"
             resizeMode="cover"
           />
         </View>

         {/* Orange Outline shape overlapping top right */}
         <View className="absolute border-[1px] border-[#E85D2A] w-[140px] h-[140px] rounded-full right-[-40px] top-[80px]" />
      </View>

      {/* Text Area */}
      <View className="w-full px-10 mt-16">
         <Text className="text-[#1A1A1A] text-[44px] font-medium leading-[52px]">{item.title}</Text>
         <Text className="text-[#888888] text-[18px] leading-[32px] mt-6 pr-10">{item.subtitle}</Text>
      </View>
    </View>
  );

  return (
    <View className="flex-1 bg-[#F8F9FA]">
      <StatusBar style="dark" />
      <SafeAreaView className="flex-1">
        <FlatList
          ref={flatListRef}
          data={SLIDES}
          renderItem={renderItem}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={(e) => {
            const index = Math.round(e.nativeEvent.contentOffset.x / SCREEN_WIDTH);
            setCurrentIndex(index);
          }}
          keyExtractor={(item) => item.id}
        />
      </SafeAreaView>

      {/* Pagination Indicators */}
      <View className="absolute bottom-12 left-10 flex-row items-center space-x-2 gap-2">
        {SLIDES.map((_, index) => (
          <View 
            key={index} 
            className={`h-[6px] rounded-full ${currentIndex === index ? 'w-8 bg-black' : 'w-2 bg-[#D1D5DB]'}`} 
          />
        ))}
      </View>

      {/* Next Button Area */}
      <View className="absolute bottom-6 right-8 w-24 h-24 justify-center items-center">
         {/* Bottom-left Blue Arc Decorator */}
         <View 
           className="absolute w-[80px] h-[80px] rounded-full border-[2px]"
           style={{
             borderColor: '#4285F4',
             borderTopColor: 'transparent',
             borderRightColor: 'transparent',
             borderBottomColor: '#4285F4',
             borderLeftColor: '#4285F4',
             transform: [{ rotate: '-15deg' }],
             bottom: 2,
             left: 2
           }}
         />

         {/* Top-right Orange Arc Decorator */}
         <View 
           className="absolute w-[80px] h-[80px] rounded-full border-[2px]"
           style={{
             borderColor: '#E85D2A',
             borderBottomColor: 'transparent',
             borderLeftColor: 'transparent',
             borderTopColor: '#E85D2A',
             borderRightColor: '#E85D2A',
             transform: [{ rotate: '-15deg' }],
             top: 2,
             right: 2
           }}
         />
         
         <TouchableOpacity 
           onPress={handleNext}
           className="w-[66px] h-[66px] rounded-full bg-black justify-center items-center z-10 shadow-lg"
           activeOpacity={0.9}
         >
            <Text className="text-white text-[24px] font-bold">{currentIndex + 1}</Text>
         </TouchableOpacity>
      </View>
    </View>
  );
}
