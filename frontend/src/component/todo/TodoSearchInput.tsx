import {TextInput, View} from "react-native";

type TodoSearchInputProps = {
    searchText: string;
    onChangeSearchText: (text: string) => void;
}

export default function TodoSearchInput({searchText, onChangeSearchText}: TodoSearchInputProps) {
    return (
        <View>
            <TextInput
                placeholder="할 일 검색하기"
                value={searchText}
                onChangeText={onChangeSearchText}
            />
        </View>
    )
}