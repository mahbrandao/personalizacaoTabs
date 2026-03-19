import { AntDesign, Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ 
      tabBarStyle:{
        backgroundColor:'white',
        height: 100,
      },
      tabBarLabelStyle:{
        fontSize: 14,
        fontWeight: 'bold',
      },
        headerShown: true,
        tabBarActiveTintColor: 'pink', // Cor da aba selecionada (Rosa)
        tabBarInactiveTintColor: '#9ca3af', // Cor da aba inativa (Cinza)
        }}>
      <Tabs.Screen
        name="index"
        options={{ 
            title: "DudAp's Home",
            tabBarIcon: ({ color }) => <AntDesign name="java" size={24} color="pink" /> 
         }}
      />
      <Tabs.Screen
        name="perfil"
        options={{ 
            title: "Perfil", 
            tabBarIcon: ({ color }) => <Ionicons name="person" size={24} color={color} />,
            tabBarBadge: 10,
        }}
      />
        <Tabs.Screen
        name="avisos"
        options={{ 
            title: "Avisos", 
            tabBarIcon: ({ color }) => <AntDesign name="alert" size={24} color="pink" />,
            tabBarBadge: 10,
        }}
      />
    </Tabs>
  );
}