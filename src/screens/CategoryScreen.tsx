import React, { useState } from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { categories, foods } from '../data/dummyData';
import CategoryButton from '../components/CategoryButton';
import FoodCard from '../components/FoodCard';

const CategoryScreen = ({ route }: any) => {
  const [selected, setSelected] = useState(route.params.categoryId);

  const filtered = foods.filter(f => f.categoryId === selected);

  return (
    <View style={styles.container}>
      <View style={styles.sidebar}>
        {categories.map(cat => (
          <CategoryButton
            key={cat.id}
            category={cat}
            vertical
            active={selected === cat.id}
            onPress={() => setSelected(cat.id)}
          />
        ))}
      </View>

      <FlatList
        data={filtered}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: 'space-between' }}
        renderItem={({ item }) => <FoodCard item={item} />}
        keyExtractor={item => item.id}
      />
    </View>
  );
};

export default CategoryScreen;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flex: 1,
  },
  sidebar: {
    width: 90,
    paddingTop: 20,
  },
});
