import {Modal, Text, TextInput, View} from "react-native";
import {ActionButton} from "../../common/ActionButton";
import {Todo} from "../../types/Todo";
import {useEffect, useState} from "react";

type TodoFormModalProps = {
    visible: boolean;
    editingTodo: Todo | null;
    onClose: () => void;
    onSaveTodo: (
        title: string,
        todoTime: string | null
    ) => Promise<void>;
}

export default function TodoFormModal({visible, editingTodo, onClose, onSaveTodo}: TodoFormModalProps) {

    const [editingTitle, setEditingTitle] = useState<string>('');
    const [editingTime, setEditingTime] = useState<string>('');

    useEffect(() => {
        if (visible) {
            setEditingTitle(editingTodo?.title ?? '');
            setEditingTime(editingTodo?.todoTime ?? '');
        }
    }, [visible, editingTodo]);

    return (
        <View>
            {visible &&
            <Modal>
                <Text>{editingTodo === null ? '할 일 추가' : '할 일 수정'}</Text>
                <TextInput
                    placeholder="제목"
                    value={editingTitle}
                    onChangeText={setEditingTitle}
                ></TextInput>
                <TextInput
                    placeholder="시간"
                    value={editingTime}
                    onChangeText={setEditingTime}
                ></TextInput>
                <ActionButton
                    title={editingTodo ? '수정' : '저장'}
                    onPress={() => onSaveTodo(editingTitle, editingTime || null)}
                />
                {editingTodo !== null ? (
                    <ActionButton title='시간 비우기' onPress={() => setEditingTime('')} />
                ) : null}
                <ActionButton title='등록 취소' onPress={() => onClose()} />
            </Modal>
}
        </View>
    )
}