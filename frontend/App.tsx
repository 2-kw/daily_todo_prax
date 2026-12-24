import {useState} from "react";
import {View} from 'react-native';
import TodoScreen from "./src/screens/TodoScreen";
import CalendarScreen from "./src/screens/CalendarScreen";
import {getToday, moveDate} from "./src/utils/DateUtils";

type Screen = 'todoScreen' | 'calendarScreen';

export default function App() {
  // 현재 화면을 표시(할 일 목록, 달력)
  const [currentScreen, setCurrentScreen] = useState<Screen>('todoScreen');
  // getToday 지연 초기화
  // 리액트가 상태를 초기화할 때 함수를 호출
  const [selectedDate, setSelectedDate] = useState<string>(getToday);

  const openCalendar = () => {
      setCurrentScreen("calendarScreen");
  };

  const openTodo = () => {
      setCurrentScreen("todoScreen");
  };

  const goToPreviousDay = () => {
      setSelectedDate(prevDate => moveDate(prevDate, -1));
  }

  const goToNextDay = () => {
      setSelectedDate(prevDate => moveDate(prevDate, 1));
  }

  const goToToday = () => {
      setSelectedDate(getToday);
  }

  return (
    <View>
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
                onSelectedDate={setSelectedDate}
                onOpenTodo={openTodo}
            />
        )}
    </View>
  );
}
