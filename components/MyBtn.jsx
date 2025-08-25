import {Button, View} from "react-native";

function MyBtn({ title, action, color}) {

    return (
        <View>
            <Button title={title} onPress={action} color={color}></Button>
        </View>
    )
}

export default MyBtn;