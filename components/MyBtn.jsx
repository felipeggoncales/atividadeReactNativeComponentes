import {Button, View} from "react-native";

function MyBtn(props) {
    return (
        <View>
            <Button title={props.title} onPress={props.action} color={props.color}></Button>
        </View>
    )
}

export default MyBtn;