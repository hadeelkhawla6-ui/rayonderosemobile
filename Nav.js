// import React, { useState } from 'react';
// import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
// import { useNavigation } from '@react-navigation/native';
// import { Ionicons } from '@expo/vector-icons';

// const Nav = ({ cart, favorites }) => {
//   const [activeDropdown, setActiveDropdown] = useState('');
//   const navigation = useNavigation();

//   const toggleDropdown = (menu) => {
//     setActiveDropdown(activeDropdown === menu ? '' : menu);
//   };

//   return (
//     <View style={styles.nav}>
//       {/* Logo */}
//       <TouchableOpacity onPress={() => navigation.navigate('Home')}>
//         <Image
//           source={{ uri: 'https://i.postimg.cc/zBNR8mwY/logo.jpg' }}
//           style={styles.logo}
//         />
//       </TouchableOpacity>

//       {/* Navigation Items */}
//       <TouchableOpacity onPress={() => navigation.navigate('Home')} style={styles.navItem}>
//         <Ionicons name="home-outline" size={24} />
//       </TouchableOpacity>

//       {/* Dropdown Items */}
//       {[
//         { title: 'Fleurs', links: ['Rose', 'Tulipes', 'Orchids'] },
//         { title: 'Plantes', links: ['Plantes médicinales', 'Plantes d’intérieur'] },
//       ].map(({ title, links }) => (
//         <View key={title} style={styles.dropdownContainer}>
//           <TouchableOpacity onPress={() => toggleDropdown(title)}>
//             <Text>{title} ▾</Text>
//           </TouchableOpacity>
//           {activeDropdown === title && links.map((link) => (
//             <TouchableOpacity key={link} onPress={() => navigation.navigate(link)}>
//               <Text style={styles.dropdownItem}>{link}</Text>
//             </TouchableOpacity>
//           ))}
//         </View>
//       ))}

//       {/* Other Static Links */}
//       <TouchableOpacity onPress={() => navigation.navigate('Cart')} style={styles.navItem}>
//         <Ionicons name="cart-outline" size={24} />
//         <Text>({cart.length})</Text>
//       </TouchableOpacity>

//       <TouchableOpacity onPress={() => navigation.navigate('Favorites')} style={styles.navItem}>
//         <Ionicons name="heart-outline" size={24} />
//         <Text>({favorites.length})</Text>
//       </TouchableOpacity>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   nav: { flexDirection: 'row', padding: 10, backgroundColor: '#f8f8f8' },
//   logo: { width: 70, height: 70 },
//   navItem: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 10 },
//   dropdownContainer: { marginVertical: 5 },
//   dropdownItem: { paddingLeft: 10, color: 'gray' },
// });

// export default Nav;