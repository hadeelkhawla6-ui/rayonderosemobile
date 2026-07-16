import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import CategoryGrid from './CategoryGrid';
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

const Tulipes = [
    { id: 1, name: "Tulipe Rose", price: 135, image: "https://i.postimg.cc/Mp1hTTvL/tulip1.jpg" },
    { id: 2, name: "Tulipe Coloré", price: 140, image: "https://i.postimg.cc/xdYBb2m1/tulip2.jpg" },
    { id: 3, name: "Bleu Tulipe", price: 150, image: "https://i.postimg.cc/pdZ4f6QY/tulip3.jpg" },
    { id: 4, name: "Boîte ronde Tulipe", price: 155, image: "https://i.postimg.cc/76Zcmnmv/tulip4.jpg" },
    { id: 5, name: "Rouge clair", price: 140, image: "https://i.postimg.cc/d1NfXZxh/tulip5.jpg" },
    { id: 6, name: "Jaune Tulipe", price: 165, image: "https://i.postimg.cc/WzQHpLjj/tulip6.jpg" },
    { id: 7, name: "Tulipe Rouge", price: 145, image: "https://i.postimg.cc/Hk0hmhND/tulip10.jpg" },
    { id: 8, name: "Boîte carré Tulipe", price: 155, image: "https://i.postimg.cc/QdZyR30J/tulip9.jpg" },
];

const Orchidees = [
    { id: 1, name: "Orchidées rouge", price: 125, image: "https://i.postimg.cc/KjfwVSy5/Whats-App-Image-2025-03-28-at-10-03-43-PM.jpg" },
    { id: 2, name: "Orchidées blanche", price: 120, image: "https://i.postimg.cc/5ybDn9D0/Whats-App-Image-2025-03-28-at-10-03-43-PM-1.jpg" },
    { id: 3, name: "Orchidées blue", price: 130, image: "https://i.postimg.cc/KcD64Lgg/Whats-App-Image-2025-03-28-at-10-03-44-PM.jpg" },
    { id: 4, name: "Orchidées jaune", price: 135, image: "https://i.postimg.cc/28Hg7DGk/Whats-App-Image-2025-03-28-at-10-03-45-PM-1.jpg" },
    { id: 5, name: "Orchidées indigo", price: 140, image: "https://i.postimg.cc/5N9Zz0wK/Whats-App-Image-2025-03-28-at-10-03-45-PM.jpg" },
    { id: 6, name: "Orchidées Myrtille", price: 150, image: "https://i.postimg.cc/zGV6dc2n/Whats-App-Image-2025-03-28-at-10-03-46-PM-1.jpg" },
    { id: 7, name: "Orchidées rose", price: 135, image: "https://i.postimg.cc/QM7PDW3C/Whats-App-Image-2025-03-28-at-10-03-47-PM.jpg" },
    { id: 8, name: "Orchidées violet", price: 125, image: "https://i.postimg.cc/nhg5NGNN/Whats-App-Image-2025-03-28-at-10-03-46-PM.jpg" },
]

const Chrysantheme = [
    { id: 1, name: "Chrysanthème jaune blue", price: 150, image: "https://i.postimg.cc/T2STTn8q/Whats-App-Image-2025-03-28-at-10-59-42-PM.jpg" },
    { id: 2, name: "Chrysanthème simple", price:175, image: "https://i.postimg.cc/D0WFqwGX/Whats-App-Image-2025-03-28-at-10-59-42-PM-1.jpg" },
    { id: 3, name: "Chrysanthème rose blue", price: 190, image: "https://i.postimg.cc/x8WQgVGF/Whats-App-Image-2025-03-28-at-10-59-43-PM.jpg" },
    { id: 4, name: "Chrysanthème blanch", price: 160, image: "https://i.postimg.cc/Z5zZdZ5W/Whats-App-Image-2025-03-28-at-10-59-44-PM.jpg" },
    { id: 5, name: "Chrysanthème colorés", price: 195, image: "https://i.postimg.cc/vZ7y7j43/Whats-App-Image-2025-03-28-at-10-59-45-PM.jpg" },
    { id: 6, name: "Chrysanthème coeur rose", price: 190, image: "https://i.postimg.cc/FsLNz1Nt/Whats-App-Image-2025-03-28-at-10-59-45-PM-1.jpg" },
    { id: 7, name: "Chrysanthème coeur violet", price:180, image: "https://i.postimg.cc/43JgW5tZ/Whats-App-Image-2025-03-28-at-10-59-46-PM.jpg"},
    { id: 8, name: "Chrysanthème coeur blue", price: 155, image: "https://i.postimg.cc/g0NPQZqh/Whats-App-Image-2025-03-28-at-10-59-47-PM.jpg"},
]

const Lysalla = [
    { id: 1, name: "Lys calla violet", price: 150, image: "https://i.postimg.cc/8chGxFzg/1.jpg" },
    { id: 2, name: "Lys calla blanch blue", price: 160, image: "https://i.postimg.cc/L4fmJWBQ/2.jpg" },
    { id: 3, name: "Lys calla rose", price: 165, image: "https://i.postimg.cc/DyTnLcxv/3.jpg" },
    { id: 4, name: "Lys calla blue", price: 150, image: "https://i.postimg.cc/kXv9ctHx/4.jpg" },
    { id: 5, name: "Lys calla rouge", price: 155, image: "https://i.postimg.cc/BnZ3wnWR/5.jpg" },
    { id: 6, name: "Lys calla orange", price: 150 , image: "https://i.postimg.cc/nLgtzKst/6.jpg" },
    { id: 7, name: "Lys calla violet blue", price:170 , image: "https://i.postimg.cc/Qt7ZWB5K/7.jpg"},
    { id: 8, name: "Lys calla indigo", price: 190, image: "https://i.postimg.cc/PqPjTV54/8.jpg"},
]
const Lis1 = [
    { id: 1, name: "Lis blanche rose", price: 150, image: "https://i.postimg.cc/Hsx3SqZB/11.jpg" },
    { id: 2, name: "Lis blanche", price: 160, image: "https://i.postimg.cc/Nj2Dt1wX/22.jpg" },
    { id: 3, name: "Lis rosee", price: 165, image: "https://i.postimg.cc/xdrR1c04/33.jpg" },
    { id: 4, name: "Lis yellow", price: 150, image: "https://i.postimg.cc/G2dxvVTP/44.jpg" },
    { id: 5, name: "Lis blue", price: 155, image: "https://i.postimg.cc/q78Gh4qM/55.jpg" },
    { id: 6, name: "Lis pink", price: 150 , image: "https://i.postimg.cc/Qtmkmmc2/66.jpg" },
    { id: 7, name: "Lis blue rose", price:170 , image: "https://i.postimg.cc/Wp9wJ9Nr/77.jpg"},
    { id: 8, name: "Lis orange", price: 190, image: "https://i.postimg.cc/d30RxCBL/88.jpg"},
]
const HomeScreen = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      {/* Search Bar */}
      <TextInput style={styles.search} placeholder="Rechercher une fleur, un bouquet..."  placeholderTextColor="#fff"/>

      {/* link item */}
      <CategoryGrid/>
 
   
      <ScrollView>
        {/* Rose Jory */}
        {/* Featured Product */}
        <TouchableOpacity onPress={() => navigation.navigate('Rose')}>
          <View style={styles.row}>
            <Text style={styles.text}>Rose Jory</Text>
            <Text style={styles.link}>See All</Text>
          </View>
        </TouchableOpacity>

        {/* Product List (Horizontal Scroll) */}
        <ScrollView horizontal={true} style={styles.Tulipes}>
          {products.map((item) => (
            <TouchableOpacity key={item.id} onPress={() => navigation.navigate('Rose', { Rose: item })}>
              <View style={styles.item}>
                <Image source={{ uri: item.image }} style={styles.image} />
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.price}>{item.price}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>


          {/* tulipes */}
        {/* Featured Product */}
        <TouchableOpacity onPress={() => navigation.navigate('Tulipes')}>
          <View style={styles.row}>
            <Text style={styles.text}>Tulipes</Text>
            <Text style={styles.link}>See All</Text>
          </View>
        </TouchableOpacity>

        {/* Product List (Horizontal Scroll) */}
        <ScrollView horizontal={true} style={styles.Tulipes}>
          {Tulipes.map((item) => (
            <TouchableOpacity key={item.id} onPress={() => navigation.navigate('Tulipes', { Tulipes: item })}>
              <View style={styles.item}>
                <Image source={{ uri: item.image }} style={styles.image} />
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.price}>{item.price}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>


         {/* Orchidees */}
        {/* Featured Product */}
        <TouchableOpacity onPress={() => navigation.navigate('Orchidees')}>
          <View style={styles.row}>
            <Text style={styles.text}>Orchidées</Text>
            <Text style={styles.link}>See All</Text>
          </View>
        </TouchableOpacity>

        {/* Product List (Horizontal Scroll) */}
        <ScrollView horizontal={true} style={styles. Orchidees}>
          { Orchidees.map((item) => (
            <TouchableOpacity key={item.id} onPress={() => navigation.navigate(' Orchidees', {  Orchidees: item })}>
              <View style={styles.item}>
                <Image source={{ uri: item.image }} style={styles.image} />
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.price}>{item.price}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>



         {/* Chrysantheme */}
        {/* Featured Product */}
        <TouchableOpacity onPress={() => navigation.navigate('Rose')}>
          <View style={styles.row}>
            <Text style={styles.text}>Chrysanthème</Text>
            <Text style={styles.link}>See All</Text>
          </View>
        </TouchableOpacity>

        {/* Product List (Horizontal Scroll) */}
        <ScrollView horizontal={true} style={styles.Chrysantheme}>
          {Chrysantheme.map((item) => (
            <TouchableOpacity key={item.id} onPress={() => navigation.navigate('Chrysantheme', { Rose: item })}>
              <View style={styles.item}>
                <Image source={{ uri: item.image }} style={styles.image} />
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.price}>{item.price}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>



         {/* Lys Calla*/}
        {/* Featured Product */}
        <TouchableOpacity onPress={() => navigation.navigate('Lysalla ')}>
          <View style={styles.row}>
            <Text style={styles.text}>Lys Calla</Text>
            <Text style={styles.link}>See All</Text>
          </View>
        </TouchableOpacity>

        {/* Product List (Horizontal Scroll) */}
        <ScrollView horizontal={true} style={styles.LysCalla }>
          {Lysalla .map((item) => (
            <TouchableOpacity key={item.id} onPress={() => navigation.navigate('Lysalla ', { Lysalla : item })}>
              <View style={styles.item}>
                <Image source={{ uri: item.image }} style={styles.image} />
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.price}>{item.price}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>


         {/*Lis */}
        {/* Featured Product */}
        <TouchableOpacity onPress={() => navigation.navigate('Lis1')}>
          <View style={styles.row}>
            <Text style={styles.text}>Lis</Text>
            <Text style={styles.link}>See All</Text>
          </View>
        </TouchableOpacity>

        {/* Product List (Horizontal Scroll) */}
        <ScrollView horizontal={true} style={styles.Lis1}>
          {Lis1.map((item) => (
            <TouchableOpacity key={item.id} onPress={() => navigation.navigate('Lis1', { Lis1: item })}>
              <View style={styles.item}>
                <Image source={{ uri: item.image }} style={styles.image} />
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.price}>{item.price}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </ScrollView>


      {/* Bottom Navigation Icons */}
      <View style={styles.navbar}>
        <TouchableOpacity onPress={() => navigation.navigate('Home')}>
          <Ionicons name="home-outline" size={28} color="#fff"/>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Favorites')}>
          <Ionicons name="heart-outline" size={28} color="#fff"/>
        </TouchableOpacity>

       <TouchableOpacity onPress={() => navigation.navigate('Cart')}>

          <Ionicons name="cart-outline" size={28} color="#fff"/>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Ionicons name="person-outline" size={28} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 70,
    backgroundColor: '#fff',
  },
   search: {
    backgroundColor: '#ff0aca', 
    color: '#fff', 
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 8,
    textAlign:'center',
    alignSelf:'center',
    fontSize: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop:10,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  text: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  link: {
    fontSize: 16,
    color: '#ff0aca',
    fontWeight:'bold',
    textDecorationLine: 'underline',

  },
  item: {
    marginRight: 15, 
    backgroundColor: '#fefefe',
    borderRadius: 8,
    padding: 5,
    height:180,
    margin:5,
    alignItems: 'center',
    elevation: 3,
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 8,
    marginBottom: 10,
    resizeMode: 'contain',
  },
  name: {
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
    marginBottom: 4,
  },
  price: {
    fontSize: 14,
    color: '#444',
  },
  navbar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 20,
    borderTopWidth: 1,
    borderRadius:10,
    borderColor: '#fff',
    color:'#fff',
    backgroundColor: '#ff0aca',
  },
  productList: {
    marginVertical: 10,
  },
});

export default HomeScreen;
