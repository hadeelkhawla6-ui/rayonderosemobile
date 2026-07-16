import React, { useEffect} from 'react';
import { View,  Image,StyleSheet} from 'react-native';

const SplashScreen = ({ navigation}) => {
  useEffect(() => {
    setTimeout(() => {
      navigation.replace('Home'); 
}, 4000);
}, []);

  return (
    <View style={styles.container}>
      <Image style={styles.image} source={{ uri: 'https://i.postimg.cc/zBNR8mwY/logo.jpg' }}/>
    </View>
);
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: '#fff'
  },
  image:{
    width:350,
    height:350,
  }
});

export default SplashScreen;
