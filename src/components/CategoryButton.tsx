import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';

const CategoryButton = ({
  category,
  onPress,
  vertical = false,
  active = false,
}: any) => {
  return (
    <TouchableOpacity
      style={[
        styles.container,
        vertical && styles.vertical,
        active && styles.active,
      ]}
      onPress={onPress}
    >
      <View style={styles.iconBox}>
        <Text style={styles.icon}>{category.icon}</Text>
      </View>
      <Text style={styles.label}>{category.name}</Text>
    </TouchableOpacity>
  );
};

export default CategoryButton;

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginHorizontal: 10,
  },
  vertical: {
    marginVertical: 12,
  },
  active: {
    backgroundColor: '#E6F6EB',
    borderRadius: 12,
    padding: 6,
  },
  iconBox: {
    backgroundColor: '#F2F2F2',
    width: 103,
    height: 103,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  icon: {
    fontSize: 24,
  },
  label: {
    fontSize: 12,
    fontWeight: '500',
  },
});
