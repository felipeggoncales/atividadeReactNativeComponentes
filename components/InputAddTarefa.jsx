import {View, Text, TextInput, StyleSheet} from "react-native";
import MyBtn from "./MyBtn";

function InputAddTarefa({ novaTarefa, setNovaTarefa, addTarefa }) {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Adicionar tarefa</Text>
            <TextInput style={styles.input} value={novaTarefa} onChangeText={setNovaTarefa} placeholder={"Insira o título da tarefa"} />
            <MyBtn title={"Adicionar tarefa"} color={"blue"} action={addTarefa} />
        </View>
    )
}

export default InputAddTarefa;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        gap: 10
    },
    input: {
        borderColor: "gray",
        paddingHorizontal: 10,
        borderRadius: 5,
        borderWidth: 2,
        fontSize: 13,
    }
})