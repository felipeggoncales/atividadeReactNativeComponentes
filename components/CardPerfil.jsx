import {View, Image, Text, StyleSheet} from "react-native";

function CardPerfil({ urlFoto, nome, descricao }) {

    return (
        <View style={styles.cardPerfil}>

            <Image
                source={urlFoto}
                style={styles.imagemPerfil}
            />

            <View>
                <Text style={styles.nomePerfil}>{nome}</Text>

                <Text style={styles.descricaoPerfil}>{descricao}</Text>
            </View>

        </View>
    )

}

const styles = StyleSheet.create({
    cardPerfil: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 15
    },
    nomePerfil: {
        fontSize: 23,
    },
    descricaoPerfil: {
        fontSize: 14,
    },
    imagemPerfil: {
        width: 100,
        height: 100,
        borderRadius: 999, // opcional: deixa a imagem circular
    }
})

export default CardPerfil;