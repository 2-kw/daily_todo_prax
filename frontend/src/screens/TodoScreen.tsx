import {View} from "react-native";
import TodoHeader from "../component/todo/TodoHeader";
import DateNavigator from "../component/todo/DateNavigator";
import ProgressCard from "../component/todo/ProgressCard";
import TodoListSection from "../component/todo/TodoListSection";
import TodoFormModal from "../component/todo/TodoFormModal";
import {useEffect, useState} from "react";
import {Todo} from "../types/Todo";
import {getTodos, createTodo, updateTodo, updateCompletion, deleteTodoById} from "../api/todoApi";
import TodoCreateButton from "../component/todo/TodoCreateButton";

type ScreenProps = {
    selectedDate: string;
    onGoToPreviousDay: () => void;
    onGoToNextDay: () => void;
    onGoToToday: () => void;
    onOpenCalendar: () => void;
};

export default function TodoScreen({selectedDate, onGoToPreviousDay, onGoToNextDay, onGoToToday, onOpenCalendar}: ScreenProps) {

    const [isDarkTheme, setIsDarkTheme] = useState<boolean>(false);

    const [todos, setTodos] = useState<Todo[]>([]);

    const [editingTodo, setEditingTodo] = useState<Todo | null>(null);

    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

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

    const deleteTodo = async (todoId: number) => {
        try {
            await deleteTodoById(todoId);

            const data = await getTodos(selectedDate);
            setTodos(data);
        } catch (error) {
            console.error(error);
        }
    }

    const openCreateModal = () => {
        setIsModalOpen(true);
        setEditingTodo(null);
    }

    const openEditModal = (todo: Todo) => {
        setIsModalOpen(true);
        setEditingTodo(todo);
    }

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
        <ProgressCard/>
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