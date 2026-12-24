import {FlatList, Text, View} from "react-native";
import {ActionButton} from "../../common/ActionButton";
import {Todo} from "../../types/Todo";
import {Checkbox} from "expo-checkbox";

type TodoItem = {
    todo: Todo;
    onEdit: (todo: Todo) => void;
    onUpdateCompletion: (todoId: number, completed: boolean) => void;
    onDelete: (todoId: number) => void;
}

export default function TodoItem({todo, onEdit, onUpdateCompletion, onDelete}: TodoItem) {

    return (
        <View>
            <Checkbox value={todo.completed} onValueChange={(completed) => onUpdateCompletion(todo.id, completed)}/>
            <Text>{todo.title}</Text>
            <Text>{todo.todoTime}</Text>
            <ActionButton title="수정" onPress={() => onEdit(todo)}/>
            <ActionButton title="삭제" onPress={() => onDelete(todo.id)}/>
        </View>
    )
}