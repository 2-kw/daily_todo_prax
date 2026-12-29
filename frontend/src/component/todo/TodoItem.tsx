import {Text, View} from "react-native";
import {ActionButton} from "../../common/ActionButton";
import {Todo} from "../../types/Todo";
import {Checkbox} from "expo-checkbox";

type TodoItemProps = {
    todo: Todo;
    onEdit: (todo: Todo) => void;
    onUpdateCompletion: (todoId: number, completed: boolean) => void;
    onDelete: (todoId: number) => void;
    onPostpone: (todo: Todo) => void;
}

export default function TodoItem({todo, onEdit, onUpdateCompletion, onDelete, onPostpone}: TodoItemProps) {

    return (
        <View>
            <Checkbox value={todo.completed} onValueChange={(completed) => onUpdateCompletion(todo.id, completed)}/>
            <Text>{todo.title}</Text>
            <Text>{todo.todoTime}</Text>
            {!todo.completed && <ActionButton title="미루기" onPress={()=>onPostpone(todo)}/>}
            <ActionButton title="수정" onPress={() => onEdit(todo)}/>
            <ActionButton title="삭제" onPress={() => onDelete(todo.id)}/>
        </View>
    )
}