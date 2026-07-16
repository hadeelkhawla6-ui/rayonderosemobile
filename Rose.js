import React from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const Rose = ({ navigation, addToCart, addToFavorites }) => {
  const products = [
    { id: 1, name: "Boîte rose rouge", price: 250, image: "https://i.postimg.cc/287pwyxf/fleurs-Roses1.jpg" },
    { id: 2, name: "Bouquet rose rouge", price: 240, image: "https://i.postimg.cc/8CsqNHg1/fleurs-Roses2.jpg" },
    { id: 3, name: "Bouquet Rose Pink", price: 257, image: "https://i.postimg.cc/XYjRDW2B/fleurs-Roses3.jpg" },
    { id: 4, name: "Bouquet rose blanc", price: 255, image: "https://i.postimg.cc/XvhtJCn9/fleurs-Roses4.jpg" },
    { id: 5, name: "Bouquet Rose Jaune", price: 275, image: "https://i.postimg.cc/vHzjnjQY/fleurs-Roses10.jpg" },
    { id: 6, name: "Bouquet coeur rose", price: 257, image: "https://i.postimg.cc/nrf5Kfjz/fleurs-Roses6.jpg" },
    { id: 7, name: "Bouquet rouge rose", price: 230, image: "https://i.postimg.cc/cC7zXkwc/fleurs-Roses7.jpg" },
    { id: 8, name: "petite bouquet rouge", price: 210, image: "https://i.postimg.cc/nVqNFrgQ/fleurs-Roses8.jpg" },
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
      {/* Add a back button with label */}
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
        <Ionicons name="arrow-back" size={24} color="#ff0aca" />
         <Text style={styles.header}> Rose Jory</Text>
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

export default Rose;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    backgroundColor: '#fff',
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
    color:'#ff0aca',
    gap: 20,
  },
});
