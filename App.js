import { Appbar, PaperProvider } from 'react-native-paper';
import Home from './src/pages/Home';
import { useState } from 'react';
import { View } from 'react-native';
import { BottomNavigation, Text, Provider } from 'react-native-paper';
import Icon from '@expo/vector-icons/MaterialCommunityIcons';


function HomeScreen() {
  return (
    <PaperProvider>
      <Home />
    </PaperProvider>
  );
}

function SettingsScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Settings!</Text>
    </View>
  );
}

export default function App() {
  const [index, setIndex] = useState(0);

  const routes = [
    { key: 'home', title: 'Home', icon: 'home' },
    { key: 'settings', title: 'Settings', icon: 'cog' },
  ];

  const renderScene = ({ route }) => {
    switch (route.key) {
      case 'home':
        return <HomeScreen />;
      case 'settings':
        return <SettingsScreen />;
      default:
        return null;
    }
  };

  return (
    <PaperProvider>
       
        {renderScene({ route: routes[index] })}
        <BottomNavigation.Bar
          navigationState={{ index, routes }}
          onTabPress={({ route }) => {
            const newIndex = routes.findIndex((r) => r.key === route.key);
            if (newIndex !== -1) {
              setIndex(newIndex);
            }
          }}
          renderIcon={({ route, color }) => (
            <Icon name={route.icon} size={24} color={color} />
          )}
          getLabelText={({ route }) => route.title}
        />
    </PaperProvider>
  );
}

