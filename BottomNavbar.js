import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

function BottomNavbar({ navigation }) {
  return (
    <View style={styles.navbar}>
      {/* Home Button */}
      <TouchableOpacity onPress={() => navigation.navigate('Home')}>
        <Ionicons name="home-outline" size={28} />
      </TouchableOpacity>

      {/* Favorites Button */}
      <TouchableOpacity onPress={() => navigation.navigate('Favorites')}>
        <Ionicons name="heart-outline" size={28} />
      </TouchableOpacity>

      {/* Cart Button */}
      <TouchableOpacity onPress={() => navigation.navigate('Cart')}>
        <Ionicons name="cart-outline" size={28} />
      </TouchableOpacity>

      {/* Profile/Login Button */}
      <TouchableOpacity onPress={() => navigation.navigate('Login')}>
        <Ionicons name="person-outline" size={28} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  navbar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#f5f5f5',
  },
});

export default BottomNavbar;
