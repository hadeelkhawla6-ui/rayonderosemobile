
import React from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet} from 'react-native';

const FavoritePage = ({ favorites, removeFromFavorites}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Vos favoris</Text>

      {favorites.length === 0? (
        <Text style={styles.noFavorites}>Aucun favori ajouté</Text>
): (
        <FlatList
          data={favorites}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item}) => (
            <View style={styles.item}>
              <Image source={{ uri: item.img}} style={styles.image} />
              <Text style={styles.name}>{item.name} - ${item.price}</Text>
              <TouchableOpacity style={styles.removeButton} onPress={() => removeFromFavorites(item.id)}>
                <Text style={styles.removeButtonText}>Enlever</Text>
              </TouchableOpacity>
            </View>
)}
        />
)}
    </View>
);
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff'},
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10, textAlign: 'center', color: '#a15966'},
  noFavorites: { fontSize: 16, textAlign: 'center', marginTop: 20, color: '#999'},
  item: { flexDirection: 'row', alignItems: 'center', marginBottom: 10, padding: 10, backgroundColor: '#f8f8f8', borderRadius: 8, elevation: 2},
  image: { width: 50, height: 50, borderRadius: 5, marginRight: 10},
  name: { flex: 1, fontSize: 16, color: '#333'},
  removeButton: { backgroundColor: '#ff4081', padding: 8, borderRadius: 5},
  removeButtonText: { color: '#fff', fontSize: 14, fontWeight: 'bold'},
});

export default FavoritePage;



