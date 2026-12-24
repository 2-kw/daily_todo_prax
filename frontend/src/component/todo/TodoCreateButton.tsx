import {View} from "react-native";
import {ActionButton} from "../../common/ActionButton";

type TodoCreateButtonProps = {
    onOpenCreateModal: () => void
}


export default function TodoCreateButton({onOpenCreateModal}: TodoCreateButtonProps) {
    return (
        <View>
            <ActionButton title="TODO 추가" onPress={onOpenCreateModal}/>
        </View>
    )
}