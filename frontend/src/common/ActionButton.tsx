import {Pressable, Text} from "react-native";

type ActionButtonProps = {
    title: string;
    onPress: () => void;
    disabled?: boolean;
}
export function ActionButton({title, onPress, disabled} : ActionButtonProps) {
    return (
        <Pressable
            accessibilityRole="button"
            onPress={onPress}
            disabled={disabled}
        >
            <Text>{title}</Text>
        </Pressable>
    )
}