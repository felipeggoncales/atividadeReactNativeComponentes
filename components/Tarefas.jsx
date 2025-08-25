import {Text, View, StyleSheet} from "react-native";

function Tarefas({ tarefas }) {

    return (

        <View style={styles.container}>

            <Text>Tarefas</Text>
            {
                tarefas.map((tarefa, index) => (
                    <Text style={styles.tarefa} key={index}>{tarefa}</Text>
                ))
            }

        </View>

    )

}

export default Tarefas;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "flex-start",
        justifyContent: "center",
        gap: 10,
        width: "100%",
    },
    tarefa: {
        padding: 8,
        width: "100%",
        borderRadius: 5,
        borderColor: "black",
        borderWidth: 1,
    }
})