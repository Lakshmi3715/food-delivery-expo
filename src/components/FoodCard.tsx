
import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons as Icon } from '@expo/vector-icons';

const FoodCard = ({ item, onImagePress, onRatingPress }: any) => {
  const [liked, setLiked] = useState(false);

  return (
    <View style={styles.card}>
      {/* Food image wrapped in TouchableOpacity */}
      <TouchableOpacity
        onPress={() => {
          if (onImagePress) {
            onImagePress(item);
          } else {
            console.log('Food image tapped:', item.name);
          }
        }}
      >
        <Image source={{ uri: item.image }} style={styles.image} />
      </TouchableOpacity>

      <View style={styles.row}>
        <Text style={styles.name}>{item.name}</Text>

        {/* Heart icon */}
        <TouchableOpacity onPress={() => setLiked(!liked)}>
          <Icon
            name={liked ? 'heart' : 'heart-outline'}
            size={18}
            color={liked ? 'red' : 'black'}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.row}>
        <Text style={styles.price}>₹{item.price}</Text>
        <Text style={styles.oldPrice}>₹{item.oldPrice}</Text>
      </View>

      {/* Ratings wrapped in TouchableOpacity */}
      <View style={styles.row}>
        <TouchableOpacity
          onPress={() => {
            if (onRatingPress) {
              onRatingPress(item);
            } else {
              console.log('Ratings tapped:', item.rating);
            }
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Icon name="star" color="#F5A623" size={14} />
            <Text style={styles.rating}>
              {item.rating} ({item.reviews}+)
            </Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default FoodCard;

const styles = StyleSheet.create({
  card: {
    width: '45%',
    backgroundColor: '#fff',
    borderRadius: 16,
    marginHorizontal: 10,
    padding: 10,
    elevation: 3,
    marginBottom: 16,
  },
  image: {
    height: 100,
    borderRadius: 12,
    marginBottom: 8,
    width: '100%',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  name: {
    fontWeight: '600',
    fontSize: 14,
  },
  price: {
    color: '#1FAF38',
    fontWeight: '700',
  },
  oldPrice: {
    textDecorationLine: 'line-through',
    color: '#999',
    fontSize: 12,
  },
  rating: {
    fontSize: 12,
    marginLeft: 4,
  },
});