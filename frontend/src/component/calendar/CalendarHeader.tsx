import {Text, View} from "react-native";
import {ActionButton} from "../../common/ActionButton";

type CalendarHeaderProps = {
    selectedDate: string;
    onOpenTodo: () => void;
};

export function CalendarHeader({selectedDate, onOpenTodo} : CalendarHeaderProps) {
    return (
        <View>
            <Text>{selectedDate}</Text>
            <Text>달력</Text>
            <ActionButton
                title="목록으로"
                onPress={onOpenTodo}
            />
        </View>
    )

}