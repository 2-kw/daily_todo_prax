import {safeArea} from "./src/styles/appStyles";
import {useState} from "react";
import {View} from 'react-native';
import TodoScreen from "./src/screens/TodoScreen";
import CalendarScreen from "./src/screens/CalendarScreen";
import {getToday, moveDate} from "./src/utils/DateUtils";
import {SafeAreaProvider, SafeAreaView} from "react-native-safe-area-context";

type Screen = 'todoScreen' | 'calendarScreen';

export default function App() {
  // 현재 화면을 표시(할 일 목록, 달력)
  const [currentScreen, setCurrentScreen] = useState<Screen>('todoScreen');
  // getToday 지연 초기화
  // 리액트가 상태를 초기화할 때 함수를 호출
  const [selectedDate, setSelectedDate] = useState<string>(getToday);

  // 달력 화면 전환
  const openCalendar = () => {
      setCurrentScreen("calendarScreen");
  };

  // 할 일 목록 화면 전환
  const openTodo = () => {
      setCurrentScreen("todoScreen");
  };

  // 이전 날짜 이동
  const goToPreviousDay = () => {
      setSelectedDate(prevDate => moveDate(prevDate, -1));
  }

  // 다음 날짜 이동
  const goToNextDay = () => {
      setSelectedDate(prevDate => moveDate(prevDate, 1));
  }

  // 오늘 날짜 이동
  const goToToday = () => {
      setSelectedDate(getToday);
  }

  // 선택한 날짜 이동
  const handleSelectedDate = (date: string) => {
      setSelectedDate(date);
      openTodo();
  }

  return (
    <SafeAreaProvider>
        <SafeAreaView style={safeArea.root}>
            {currentScreen === 'todoScreen' ? (
                <TodoScreen
                    selectedDate={selectedDate}
                    onGoToPreviousDay={goToPreviousDay}
                    onGoToNextDay={goToNextDay}
                    onGoToToday={goToToday}
                    onOpenCalendar={openCalendar}
                />
            ) : (
                <CalendarScreen
                    selectedDate={selectedDate}
                    onHandleSelectedDate={handleSelectedDate}
                    onOpenTodo={openTodo}
                />
            )}
        </SafeAreaView>
    </SafeAreaProvider>
  );
}
