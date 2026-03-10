import { StyleSheet } from "react-native";
import CardContent from "react-native-paper/lib/typescript/components/Card/CardContent";

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    padding: 5,
    display: "flex",
    width: '100%',
  },
  cardContent: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    padding: 8,
    width: 325,
    gap: 8,
  },
  textContainer : {
    display: "flex",  
    gap: 4,
  },
  searchContainer: {
     padding: 8,
     backgroundColor: '#fff',
   },
  searchInput: {
     backgroundColor: 'white',
  },
  card:{
    borderWidth: 1,
    borderColor: "black",
    borderRadius: 8,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    padding: 8,
    width: 325,
    gap: 8,
  }, 
  avatar:{
    width: 75,
    height: 75,
    borderRadius: 999,
  },
  boldText: {
    fontWeight: "bold",
  },
  scroll: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    paddingVertical: 8,
  },
  root: {
    flex: 1,
    backgroundColor: '#fff',
  }
});

export default styles;