import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Ionicons as Icon } from '@expo/vector-icons';

const TopBar = ({ onProfilePress, onLocationPress, onNotificationPress }: any) => {
  return (
    <View style={styles.container}>
      <View style={styles.left}>
        {/* Profile avatar */}
        <TouchableOpacity
          onPress={() => {
            if (onProfilePress) onProfilePress();
            else console.log('Profile tapped');
          }}
        >
          <Image
            source={{ uri: 'https://i.pravatar.cc/100' }}
            style={styles.avatar}
          />
        </TouchableOpacity>

        {/* Location */}
        <TouchableOpacity
          onPress={() => {
            if (onLocationPress) onLocationPress();
            else console.log('Location tapped');
          }}
        >
          <View>
            <Text style={styles.deliver}>Deliver to</Text>
            <Text style={styles.location}>
              Bengaluru <Icon name="chevron-down" size={14} />
            </Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Notification bell */}
      <TouchableOpacity
        style={styles.notificationBox}
        onPress={() => {
          if (onNotificationPress) onNotificationPress();
          else console.log('Notification tapped');
        }}
      >
        <Icon name="notifications-outline" size={22} color="#000" />
        <View style={styles.badge} />
      </TouchableOpacity>
    </View>
  );
};

export default TopBar;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    marginRight: 10,
  },
  deliver: {
    fontSize: 12,
    color: '#777',
  },
  location: {
    fontSize: 14,
    fontWeight: '600',
  },
  notificationBox: {
    backgroundColor: '#F2F2F2',
    padding: 10,
    borderRadius: 12,
  },
  badge: {
    position: 'absolute',
    right: 5,
    top: 5,
    width: 10,
    height: 10,
    backgroundColor: 'red',
    borderRadius: 5,
  },
});