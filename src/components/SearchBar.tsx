import React from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons as Icon } from '@expo/vector-icons';

const SearchBar = ({ onFilterPress }: any) => {
  return (
    <View style={styles.container}>
      <Icon name="search-outline" size={20} color="#999" />
      <TextInput
        placeholder="What food you want delivered?"
        style={styles.input}
        placeholderTextColor="#999"
      />

      {/* Filter button wrapped in TouchableOpacity */}
      <TouchableOpacity
        onPress={() => {
          if (onFilterPress) {
            onFilterPress();
          } else {
            console.log('Filter button tapped');
          }
        }}
      >
        <Icon name="options-outline" size={20} color="#999" />
      </TouchableOpacity>
    </View>
  );
};

export default SearchBar;

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    backgroundColor: '#F2F2F2',
    borderRadius: 12,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  input: {
    flex: 1,
    marginHorizontal: 8,
    height: 44,
  },
});