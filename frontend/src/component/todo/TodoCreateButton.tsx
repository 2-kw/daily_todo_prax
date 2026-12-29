import {type ScreenStyles} from "../../styles/appStyles";
import {View} from "react-native";
import {ActionButton} from "../../common/ActionButton";

type TodoCreateButtonProps = {
    styles: ScreenStyles;
    onOpenCreateModal: () => void
}


export default function TodoCreateButton({styles, onOpenCreateModal}: TodoCreateButtonProps) {
    return (
        <View style={styles.create}>
            <ActionButton style={styles.buttons.primary} title="TODO 추가" onPress={onOpenCreateModal}/>
        </View>
    )
}