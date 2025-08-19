import {Text, View, StyleSheet} from "react-native";

export default function Titulo(props) {
    return (
        <View>
            <Text style={styles.titulo}> {props.text} </Text>
        </View>
    )
}

const styles = StyleSheet.create({
    titulo: {
        fontSize: 34,
        color: "green",
        fontWeight: "bold",
        textAlign: "center"
    }
})