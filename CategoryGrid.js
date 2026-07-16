import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Image} from 'react-native';
import { useNavigation} from '@react-navigation/native'; 
import { ScrollView } from 'react-native-gesture-handler';

const categories = [
  { id: '1', name: 'Fleurs', image: 'https://i.postimg.cc/287pwyxf/fleurs-Roses1.jpg'},
  { id: '2', name: 'Plantes', image: 'https://i.postimg.cc/5NT6nZyM/pothos-Plant.jpg'},
  { id: '3', name: 'Occasions', image: 'https://i.postimg.cc/3rSkNf2p/brithday1.jpg'},
  { id: '4', name: 'Invitation', image: 'https://i.postimg.cc/NM36Fg87/18.jpg'},
  { id: '5', name: 'Mariage', image: 'https://i.pinimg.com/736x/a1/82/c7/a182c7b30f9b166c34f3aaf3748d90ed.jpg'},
];

const CategoryGrid = () => {
  const navigation = useNavigation(); 

  return (
    <View >
      <FlatList
        data={categories}
        keyExtractor={(item) => item.id}
        numColumns={3}
        renderItem={({ item}) => (
          <TouchableOpacity
            style={styles.item}
            onPress={() => navigation.navigate('CategoryDetails', { category: item})}
>
            <Image source={{ uri: item.image}} style={styles.image} />
            <Text style={styles.name}>{item.name}</Text>
          </TouchableOpacity>
)}
      />
     
    </View>
);
};
const styles = StyleSheet.create({
  container: { 
    flex: 50, 
    backgroundColor: '#fff',
    padding:10,
   
},
  item: { 
    flex: 1, 
    alignItems: 'center', 
    marginVertical: 10,
},
  image: { 
    width: 70, 
    height: 70, 
    borderRadius: 50, 
    marginBottom: 5
},
  name: { 
    fontSize: 14, 
    fontWeight: 'bold', 
    textAlign: 'center'
},
});


export default CategoryGrid;


