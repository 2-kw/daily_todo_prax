import {type ScreenStyles} from "../../styles/appStyles";
import {Keyboard, KeyboardAvoidingView, Modal, Platform, Text, TextInput, View} from "react-native";
import {SafeAreaProvider, SafeAreaView} from "react-native-safe-area-context";
import {ActionButton} from "../../common/ActionButton";
import {Todo} from "../../types/Todo";
import {useEffect, useState} from "react";
import DateTimePicker from '@react-native-community/datetimepicker';
import {formatTime} from "../../utils/DateUtils";

type TodoFormModalProps = {
    styles: ScreenStyles;
    visible: boolean;
    editingTodo: Todo | null;
    onClose: () => void;
    onSaveTodo: (
        title: string,
        todoTime: string | null
    ) => Promise<void>;
    formError: string | null;
}

export default function TodoFormModal({styles, visible, editingTodo, onClose, onSaveTodo, formError}: TodoFormModalProps) {
    // 이미 등록된 할 일의 제목
    const [editingTitle, setEditingTitle] = useState<string>('');
    // 이미 등록된 할 일의 시간
    const [editingTime, setEditingTime] = useState<string>('');
    // 현재 시간 선택기에서 선택 중인 시간
    const [pickerTime, setPickerTime] = useState<Date | null>(null);
    // 제목이 빈값인지 여부 확인
    const isValidTitle = editingTitle.trim().length> 0;

    // 폼이 열리는 시점을 관리
    useEffect(() => {
        if (visible) {
            setEditingTitle(editingTodo?.title ?? '');
            setEditingTime(editingTodo?.todoTime ?? '');
            setPickerTime(null);
        }
    }, [visible, editingTodo]);

    // 시간 선택기 spinner를 오픈
    function openTimePicker() {
        Keyboard.dismiss();

        if(pickerTime !== null) {
            setPickerTime(null);
            return;
        }

        const initialTime = new Date();

        // 수정 시 기존에 있는 시간을 세팅
        if (editingTime !== '') {
            const [hours, minutes] = editingTime.split(':').map(Number);
            initialTime.setHours(hours, minutes, 0, 0);
        }

        setPickerTime(initialTime);
    }

    return (
        <View>
            {visible &&
            <Modal transparent>
                <SafeAreaProvider style={styles.backdrop}>
                    <KeyboardAvoidingView
                        style={styles.backdrop}
                        behavior="padding"
                        enabled={Platform.OS === 'ios'}
                    >
                        <SafeAreaView style={styles.sheet}>
                            <Text style={styles.formTitle}>{editingTodo === null ? '할 일 추가' : '할 일 수정'}</Text>
                            <TextInput style={styles.input} placeholderTextColor={styles.placeholder}
                                placeholder="제목"
                                value={editingTitle}
                                onChangeText={setEditingTitle}
                                maxLength={200}
                            ></TextInput>
                            <ActionButton style={styles.buttons.accent}
                                title={editingTime !== '' ? `시간 변경 · ${editingTime}` : '시간 선택'}
                                onPress={openTimePicker}
                            />
                            {pickerTime !== null && (
                                <View style={styles.picker}>
                                    <DateTimePicker textColor={styles.task.color}
                                        value={pickerTime}
                                        mode="time"
                                        display="spinner"
                                        onValueChange={(_event, date) => {
                                            setEditingTime(formatTime(date));
                                            setPickerTime(Platform.OS === 'android' ? null : date);
                                        }}
                                        onDismiss={() => {
                                            setPickerTime(null);
                                        }}
                                    />
                                </View>
                            )}
                            {editingTime !== '' && (
                                <ActionButton style={styles.buttons.quiet} title="시간 비우기" onPress={() => setEditingTime('')}/>
                            )}
                            {formError !== null && (
                                <Text style={styles.error}>{formError}</Text>
                            )}
                            <ActionButton style={styles.buttons.primary}
                                title={editingTodo ? '수정' : '저장'}
                                onPress={() => onSaveTodo(editingTitle.trim(), editingTime || null)}
                                disabled={!isValidTitle}
                            />
                            <ActionButton style={styles.buttons.quiet} title={editingTodo ? '수정 취소' : '등록 취소'} onPress={() => onClose()} />
                        </SafeAreaView>
                    </KeyboardAvoidingView>
                </SafeAreaProvider>
            </Modal>
            }
        </View>
    )
}