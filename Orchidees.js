import React from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const Orchidees = ({ navigation, addToCart, addToFavorites }) => {
  const products = [
    { id: 1, name: "Orchidées rouge", price: 125, image: "https://i.postimg.cc/KjfwVSy5/Whats-App-Image-2025-03-28-at-10-03-43-PM.jpg" },
    { id: 2, name: "Orchidées blanche", price: 120, image: "https://i.postimg.cc/5ybDn9D0/Whats-App-Image-2025-03-28-at-10-03-43-PM-1.jpg" },
    { id: 3, name: "Orchidées blue", price: 130, image: "https://i.postimg.cc/KcD64Lgg/Whats-App-Image-2025-03-28-at-10-03-44-PM.jpg" },
    { id: 4, name: "Orchidées jaune", price: 135, image: "https://i.postimg.cc/28Hg7DGk/Whats-App-Image-2025-03-28-at-10-03-45-PM-1.jpg" },
    { id: 5, name: "Orchidées indigo", price: 140, image: "https://i.postimg.cc/5N9Zz0wK/Whats-App-Image-2025-03-28-at-10-03-45-PM.jpg" },
    { id: 6, name: "Orchidées Myrtille", price: 150, image: "https://i.postimg.cc/zGV6dc2n/Whats-App-Image-2025-03-28-at-10-03-46-PM-1.jpg" },
    { id: 7, name: "Orchidées rose", price: 135, image: "https://i.postimg.cc/QM7PDW3C/Whats-App-Image-2025-03-28-at-10-03-47-PM.jpg" },
    { id: 8, name: "Orchidées violet", price: 125, image: "https://i.postimg.cc/nhg5NGNN/Whats-App-Image-2025-03-28-at-10-03-46-PM.jpg" },
  ];

  const renderItem = ({ item }) => (
    <View style={styles.productBox}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <Text style={styles.title}>{item.name}</Text>
      <Text style={styles.price}>${item.price}</Text>
      <View style={styles.icons}>
        <TouchableOpacity onPress={() => addToFavorites(item)}>
          <Ionicons name="heart-outline" size={24} color="#ff0aca" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => addToCart(item)}>
          <Ionicons name="cart-outline" size={24} color="#ff0aca" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Add a back button */}
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
        <Ionicons name="arrow-back" size={24} color="#ff0aca" />
        <Text style={styles.header}> Orchidées</Text>
      </TouchableOpacity>

      <FlatList
        data={products}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        contentContainerStyle={styles.list}
      />
    </View>
  );
};

export default Orchidees;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    backgroundColor: '#fff',
  },
  header: {
    fontSize: 24,
    color: '#ff0aca',
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  list: {
    paddingBottom: 20,
  },
  productBox: {
    flex: 1,
    margin: 8,
    backgroundColor: '#fefefe',
    borderRadius: 10,
    padding: 10,
    alignItems: 'center',
    elevation: 3,
  },
  image: {
    width: 130,
    height: 130,
    borderRadius: 8,
    marginBottom: 8,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
    marginBottom: 4,
  },
  price: {
    fontSize: 14,
    color: '#444',
    marginBottom: 6,
  },
  icons: {
    flexDirection: 'row',
    gap: 20,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  backText: {
    fontSize: 18,
    color: '#ff0aca',
    marginLeft: 5,
  },
});
