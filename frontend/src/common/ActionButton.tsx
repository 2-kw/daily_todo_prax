import {Pressable, Text} from "react-native";

type ActionButtonProps = {
    title: string;
    onPress: () => void;
}
export function ActionButton({title, onPress} : ActionButtonProps) {
    return (
        <Pressable
            accessibilityRole="button"
            onPress={onPress}
        >
            <Text>{title}</Text>
        </Pressable>
    )
}