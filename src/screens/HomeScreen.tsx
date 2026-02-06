import React from 'react';
import { ScrollView, View, StyleSheet } from 'react-native';
import TopBar from '../components/TopBar';
import Banner from '../components/Banner';
import SearchBar from '../components/SearchBar';
import SectionHeader from '../components/SectionHeader';
import FoodCard from '../components/FoodCard';
import CategoryButton from '../components/CategoryButton';
import { categories, foods } from '../data/dummyData';
import { useNavigation } from '@react-navigation/native';

const HomeScreen = () => {
  const navigation = useNavigation<any>();

  return (
    <ScrollView style={styles.container}>
      <TopBar />
      <Banner />
      <SearchBar />
    <View style={{ alignItems: 'center' }}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {categories.map(cat => (
          <CategoryButton
            key={cat.id}
            category={cat}
            onPress={() =>
              navigation.navigate('Category', { categoryId: cat.id })
            }
          />
        ))}
      </ScrollView>
     </View>

      <SectionHeader title="Best Selling" />
      <ScrollView horizontal>
        {foods.map(item => (
          <FoodCard key={item.id} item={item} />
        ))}
      </ScrollView>

      <SectionHeader title="Recommendations For You" />
      <ScrollView horizontal>
        {foods.map(item => (
          <FoodCard key={item.id} item={item} />
        ))}
      </ScrollView>
      <View
        style={{
          height: 50,
          backgroundColor: '#7C3225',
          borderTopLeftRadius:15,   // curve top-left corner
          borderTopRightRadius: 15,  // curve top-right corner
        }}
      />
    </ScrollView>
    
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
  },
});
