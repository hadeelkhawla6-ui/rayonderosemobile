import React, { useState} from 'react';
import { NavigationContainer} from '@react-navigation/native';
import { createStackNavigator} from '@react-navigation/stack';
import SplashScreen from './SplashScreen';
import HomeScreen from './HomeScreen';
import CategoryGrid from './CategoryGrid';
import Rose from './Rose';
import Tulipes from './Tulipes';
import Orchidees from './Orchidees';
import CartScreen from './CartScreen';
import CategoryDetails from './CategoryDetails';
import FavoritePage from './FavoritePage'; 

const Stack = createStackNavigator();

function App() {
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);

  const addToCart = (item) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((i) => i.id === item.id);
      if (existingItem) {
        return prevCart.map((i) =>
          i.id === item.id? {...i, quantity: i.quantity + 1}: i
);
}
      return [...prevCart, {...item, quantity: 1}];
});
};

  const removeFromCart = (itemId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id!== itemId));
};

  const updateCartItemQuantity = (itemId, newQuantity) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === itemId? {...item, quantity: newQuantity}: item
)
);
};

  const addToFavorites = (product) => {
    setFavorites((prevFavorites) => {
      if (!prevFavorites.find((fav) => fav.id === product.id)) {
        return [...prevFavorites, product];
}
      return prevFavorites;
});
};

  const removeFromFavorites = (productId) => {
    setFavorites((prevFavorites) =>
      prevFavorites.filter((item) => item.id!== productId)
);
};

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Splash">
        <Stack.Screen name="Splash" component={SplashScreen} options={{ headerShown: false}} />
        <Stack.Screen name="Home" component={HomeScreen}  options={{ headerShown: false}} />
        <Stack.Screen name="CategoryGrid" component={CategoryGrid} />
        <Stack.Screen name="CategoryDetails" component={CategoryDetails}  options={{ headerShown: false}} />
        <Stack.Screen name="Products"  options={{ headerShown: false}}>
          {props => <Rose {...props} addToCart={addToCart} />}
        </Stack.Screen>
        
        <Stack.Screen name="Tulipes"  options={{ headerShown: false}}>
          {props => <Tulipes {...props} addToCart={addToCart} />}
        </Stack.Screen>

         <Stack.Screen name="Rose"  options={{ headerShown: false}}>
          {props => <Rose {...props} addToCart={addToCart} />}
        </Stack.Screen>

         <Stack.Screen name="Orchidees"  options={{ headerShown: false}}>
          {props => <Orchidees {...props} addToCart={addToCart} />}
        </Stack.Screen>



        <Stack.Screen name="Cart"  options={{ headerShown: false}}>
          {props => (
            <CartScreen
              {...props}
              cart={cart}
              updateCartItemQuantity={updateCartItemQuantity}
              removeFromCart={removeFromCart}
            />
)}
        </Stack.Screen>
        <Stack.Screen name="Favorites">
          {props => <FavoritePage {...props} favorites={favorites} removeFromFavorites={removeFromFavorites} />}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
);
}

export default App;

