import { View, StyleSheet, ScrollView} from "react-native";
import {useState} from "react";
import Titulo from "./components/Titulo";
import InputAddTarefa from "./components/InputAddTarefa";
import CardPerfil from "./components/CardPerfil";
import Tarefas from "./components/Tarefas";

export default function App() {

    const [tarefas, setTarefas] = useState([]);
    const [novaTarefa, setNovaTarefa] = useState("");

    function addTarefa() {

        if (novaTarefa == "") {
            return alert("Preencha os campos!");
        }

        return setTarefas([...tarefas, novaTarefa]), alert(`Tarefa "${novaTarefa}" adicionada!`);
    }

    return (
        <ScrollView style={styles.containerPai}>

            <View style={styles.container}>

                <Titulo text={"BEM-VINDO!"}/>

                <CardPerfil urlFoto={require("./assets/img/fotoPerfil.png")} nome={"Felipe Gonçales"} descricao={"Usuário da lista de tarefas"} />

                <InputAddTarefa novaTarefa={novaTarefa} setNovaTarefa={setNovaTarefa} addTarefa={addTarefa} />

                <Tarefas tarefas={tarefas} />
            </View>

        </ScrollView>
    )

}

const styles = StyleSheet.create({
    containerPai: {
        flex: 1,
        gap: 30,
        padding: 40
    },
    container: {
        flex: 1,
        gap: 30
    }
})