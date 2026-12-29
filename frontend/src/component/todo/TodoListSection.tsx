import {FlatList, Text, View} from "react-native";
import TodoItem from "./TodoItem";
import TodoSearchInput from "./TodoSearchInput";
import {Todo} from "../../types/Todo";
import {useState} from "react";

type TodoListSectionProps = {
    todos: Todo[];
    onEdit: (todo: Todo) => void;
    onUpdateCompletion: (todoId: number, completed: boolean) => void;
    onDelete: (todoId: number) => void;
    onPostpone: (todo: Todo) => void;
}

export default function TodoListSection({todos, onEdit, onUpdateCompletion, onDelete, onPostpone}: TodoListSectionProps) {
    // 검색어 상태 관리
    const [searchText, setSearchText] = useState<string>('');
    // 검색어 키워드(공백 제거, 소문자 변환)
    // 계산 할 수 있는 값으므로 state 관리를 하지 않음
    const keyword = searchText.trim().toLowerCase();
    // 검색어에 해당하는 할 일 목록
    const searchedTodos = todos.filter((todo) => todo.title.toLocaleLowerCase().includes(keyword))

    return (
        <View>
            <TodoSearchInput
                searchText={searchText}
                onChangeSearchText={setSearchText}
            />
            <Text>할 일 목록</Text>
            {searchedTodos.length === 0 ? <Text>할 일 목록이 없습니다.</Text> : (
                <FlatList
                    data={searchedTodos}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({item}) =>
                        <TodoItem todo={item} onEdit={onEdit} onUpdateCompletion={onUpdateCompletion} onDelete={onDelete} onPostpone={onPostpone}/>
                }
                />
            )}
        </View>
    )
}