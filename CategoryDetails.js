import React from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';

const CategoryDetails = () => {
  const navigation = useNavigation(); 

  const products = [
    { id: 11, name: "Rose Jory", price: 135, image: "https://i.postimg.cc/287pwyxf/fleurs-Roses1.jpg" },
    { id: 12, name: "Tulipes", price: 140, image: "https://i.postimg.cc/xdYBb2m1/tulip2.jpg" },
    { id: 13, name: "Orchidées", price: 150, image: "https://i.postimg.cc/KjfwVSy5/Whats-App-Image-2025-03-28-at-10-03-43-PM.jpg" },
    { id: 14, name: "Chrysanthème", price: 155, image: "https://i.postimg.cc/g0NPQZqh/Whats-App-Image-2025-03-28-at-10-59-47-PM.jpg" },
    { id: 15, name: "Lys Calla", price: 140, image: "https://i.postimg.cc/PqPjTV54/8.jpg" },
    { id: 16, name: "Lis", price: 165, image: "https://i.postimg.cc/d30RxCBL/88.jpg" },
  ];

  const renderItem = ({ item }) => (
    <View style={styles.productBox}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <Text style={styles.title}>{item.name}</Text> 
    </View>
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
        <Ionicons name="arrow-back" size={24} color="#ff0aca" />
        <Text style={styles.header}> Fleurs</Text>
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    backgroundColor: '#fff',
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
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
    header: {
    fontSize: 24,
    color: '#a1596',
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
    backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  backText: {
    fontSize: 18,
    color: '#a15966',
    marginLeft: 5,
  },
   header: {
    fontSize: 24,
    color: '#ff0aca',
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  backImage: {
  width: 50,  // حجم الصورة
  height: 50, // حجم الصورة
  marginRight: 8, // إبعادها قليلاً عن النص
},

});

export default CategoryDetails;