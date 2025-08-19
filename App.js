import {Button, Text, View, StyleSheet} from "react-native";
import {useState} from "react";
import Titulo from "./components/Titulo";
import MyBtn from "./components/MyBtn";

export default function App() {
  const [numero, setNumero] = useState(0);

  function alertMessage() {
    return alert("Clicou no botão!")
  }

  return (
      <View style={styles.container}>
        <Titulo text={"DESAFIO"} />

        <MyBtn title={"Clique aqui"} action={alertMessage} color={"red"} />
      </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20
  }
})