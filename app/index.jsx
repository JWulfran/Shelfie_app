import { StyleSheet, Text, View, Image } from "react-native";
import { Link } from "expo-router";
import Logo from "../assets/img/logo_JM.png";

const Home = () => {
  return(
    <View style={styles.container}> 
      <Image source={Logo} style={styles.img}/> 
      <Text style={[styles.title, {color: 'purple'}]}>The Number 1</Text>
      <Text style={{marginTop: 20, marginBottom: 30}}>Reading list App</Text>
      <Link href="/about" style={styles.card}>
        <Text>Go to the about page</Text>
      </Link>
      <Link href="/contact" style={styles.card}>  
        <Text>Go to the contact page</Text>
      </Link>
    </View>
  )
};

export default Home;

const styles = StyleSheet.create({
  container:{
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  title: {
    fontWeight: 'bold',
    fontSize: 18
  },
  card: {
    backgroundColor: '#eee',
    padding: 20,
    marginVertical: 30,
    borderRadius: 5,
    boxShadow: '4px 4px rgba(0,0,0,0.1)'
  },
  img:{
    marginVertical: 20
  }
});
