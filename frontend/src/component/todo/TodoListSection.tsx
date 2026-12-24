import {FlatList, Text, View} from "react-native";
import TodoItem from "./TodoItem";
import TodoSearchInput from "./TodoSearchInput";
import {Todo} from "../../types/Todo";

type TodoListSectionProps = {
    todos: Todo[];
    onEdit: (todo: Todo) => void;
    onUpdateCompletion: (todoId: number, completed: boolean) => void;
    onDelete: (todoId: number) => void;
}

export default function TodoListSection({todos, onEdit, onUpdateCompletion, onDelete}: TodoListSectionProps) {
    return (
        <View>
            <Text>할 일 목록</Text>
            <TodoSearchInput />
            <FlatList
                data={todos}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({item}) =>
                    <TodoItem todo={item} onEdit={onEdit} onUpdateCompletion={onUpdateCompletion} onDelete={onDelete} />
            }
            />
        </View>
    )
}