import {View} from "react-native";
import TodoHeader from "../component/todo/TodoHeader";
import DateNavigator from "../component/todo/DateNavigator";
import ProgressCard from "../component/todo/ProgressCard";
import TodoListSection from "../component/todo/TodoListSection";
import TodoFormModal from "../component/todo/TodoFormModal";
import {useEffect, useState} from "react";
import {Todo} from "../types/Todo";
import {createTodo, deleteTodoById, getTodos, updateCompletion, updateTodo} from "../api/todoApi";
import TodoCreateButton from "../component/todo/TodoCreateButton";

type ScreenProps = {
    selectedDate: string;
    onGoToPreviousDay: () => void;
    onGoToNextDay: () => void;
    onGoToToday: () => void;
    onOpenCalendar: () => void;
};

export default function TodoScreen({selectedDate, onGoToPreviousDay, onGoToNextDay, onGoToToday, onOpenCalendar}: ScreenProps) {
    // 다크 테마 상태 관리
    const [isDarkTheme, setIsDarkTheme] = useState<boolean>(false);
    // 할 일 목록 상태 관리
    const [todos, setTodos] = useState<Todo[]>([]);
    // 수정 중인 할 일 상태 관리
    const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
    // 폼이 열리는 시점을 관리
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

    // 할 일 목록 렌더링 시점 관리
    useEffect(() => {
        const fetchTodo = async () => {
            try {
                const response = await getTodos(selectedDate);
                setTodos(response);
            } catch (error) {
                console.error(error);
            }
        };

        fetchTodo();
    }, [selectedDate]);

    // 할 일 저장 및 수정 함수
    const saveTodo = async (
        title: string,
        todoTime: string | null
    )=> {
        try {
            if(editingTodo === null) {
                // 저장
                await createTodo({title, todoDate: selectedDate, todoTime});
            } else {
                // 수정
                await updateTodo(editingTodo.id, {title, todoTime});
            }
            closeModal();

            const data = await getTodos(selectedDate);
            setTodos(data);

        } catch (error) {
            console.error(error);
        }
    };

    // 할 일 완료 상태 업데이트 함수
    const updateTodoCompletion = async (
        todoId: number,
        completed: boolean
    ) => {
        try{
            await updateCompletion(todoId, completed);

            const data = await getTodos(selectedDate);
            setTodos(data);
        } catch (error) {
            console.error(error);
        }
    }

    // 할 일 삭제 함수
    const deleteTodo = async (todoId: number) => {
        try {
            await deleteTodoById(todoId);

            const data = await getTodos(selectedDate);
            setTodos(data);
        } catch (error) {
            console.error(error);
        }
    }

    // 할 일 추가 모달 열기 함수
    const openCreateModal = () => {
        setIsModalOpen(true);
        setEditingTodo(null);
    }

    // 할 일 수정 모달 열기 함수
    const openEditModal = (todo: Todo) => {
        setIsModalOpen(true);
        setEditingTodo(todo);
    }

    // 모달 닫기 함수
    const closeModal = () => {
        setIsModalOpen(false);
        setEditingTodo(null);
    }

  return (
      <View>
        <TodoHeader
            isDarkMode={isDarkTheme}
            onChangeTheme={() => setIsDarkTheme(!isDarkTheme)}
            selectedDate={selectedDate}
        />
        <DateNavigator
            onGoToPreviousDay={onGoToPreviousDay}
            onGoToNextDay={onGoToNextDay}
            onGoToToday={onGoToToday}
            onOpenCalendar={onOpenCalendar}
        />
        <ProgressCard
            totalCount={todos.length}
            completedCount={todos.filter(todo => todo.completed).length}
            completedRate={todos.filter(todo => todo.completed).length / todos.length * 100}
        />
        <TodoCreateButton
            onOpenCreateModal={openCreateModal}
        />
        <TodoFormModal
            visible={isModalOpen}
            editingTodo={editingTodo}
            onClose={closeModal}
            onSaveTodo={saveTodo}
        />
        <TodoListSection
            todos={todos}
            onEdit={openEditModal}
            onUpdateCompletion={updateTodoCompletion}
            onDelete={deleteTodo}
        />
      </View>
  )
}