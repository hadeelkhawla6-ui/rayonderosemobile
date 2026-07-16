import React from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const Tulipes = ({ navigation, addToCart, addToFavorites }) => {
  const products = [
    { id: 11, name: "Tulipe Rose", price: 135, image: "https://i.postimg.cc/Mp1hTTvL/tulip1.jpg" },
    { id: 12, name: "Tulipe Coloré", price: 140, image: "https://i.postimg.cc/xdYBb2m1/tulip2.jpg" },
    { id: 13, name: "Bleu Tulipe", price: 150, image: "https://i.postimg.cc/pdZ4f6QY/tulip3.jpg" },
    { id: 14, name: "Boîte ronde Tulipe", price: 155, image: "https://i.postimg.cc/76Zcmnmv/tulip4.jpg" },
    { id: 15, name: "Rouge clair", price: 140, image: "https://i.postimg.cc/d1NfXZxh/tulip5.jpg" },
    { id: 16, name: "Jaune Tulipe", price: 165, image: "https://i.postimg.cc/WzQHpLjj/tulip6.jpg" },
    { id: 17, name: "Tulipe Rouge", price: 145, image: "https://i.postimg.cc/Hk0hmhND/tulip10.jpg" },
    { id: 18, name: "Boîte carré Tulipe", price: 155, image: "https://i.postimg.cc/QdZyR30J/tulip9.jpg" },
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
        <Text style={styles.header}> Tulipe</Text>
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

export default Tulipes;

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
