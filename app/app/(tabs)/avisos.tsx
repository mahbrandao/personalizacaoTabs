import { View, Text, Image, ScrollView } from "react-native";
import styles from "../css/homeStyle";

export default function Home() {
  return (
    <ScrollView>
      <View style={styles.container}> //Equivalente as divs
        <Text style={styles.titulo}>Avisos</Text>
        <View style={styles.contCard}>

          <View style={styles.card}>
          </View>

          <View style={styles.card}>
          </View>
          
        </View>
      </View>
    </ScrollView>
  );
}