import {View} from "react-native";
import {CalendarHeader} from "../component/calendar/CalendarHeader";
import CalendarView from "../component/calendar/CalendarView";
import {useState, useEffect} from "react";
import {CalendarSummary} from "../types/Todo";
import {findCalendarSummary} from "../api/todoApi";

type CalendarScreenProps = {
    selectedDate: string;
    onHandleSelectedDate: (date: string) => void;
    onOpenTodo: () => void;
}

export default function CalendarScreen({selectedDate, onHandleSelectedDate, onOpenTodo}: CalendarScreenProps) {
    // 현재 선택된 달의 상태를 관리
    const [visibleMonth, setVisibleMonth] = useState<string>(selectedDate.slice(0, 7));
    // 현재 선택된 달의 일정 요약을 관리
    const [calendarSummary, setCalendarSummary] = useState<CalendarSummary[] | null>(null);

    useEffect(() => {
        const fetchCalendarSummary = async () => {
            try {
                const response = await findCalendarSummary(visibleMonth);
                setCalendarSummary(response);
            }catch(error) {
                console.error(error);
            }
        };

        fetchCalendarSummary();
    }, [visibleMonth]);

  return (
    <View>
      <CalendarHeader
          selectedDate={selectedDate}
          onOpenTodo={onOpenTodo}
      />
      <CalendarView
          selectedDate={selectedDate}
          calendarSummary={calendarSummary}
          onHandleSelectedDate={onHandleSelectedDate}
          onChangeMonth={setVisibleMonth}
      />
    </View>
  );
}