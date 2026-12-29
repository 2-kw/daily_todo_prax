import {View} from "react-native";
import {Calendar} from "react-native-calendars";
import {CalendarSummary} from "../../types/Todo";

type CalendarViewProps = {
    selectedDate: string;
    calendarSummary: CalendarSummary[] | null;
    onHandleSelectedDate: (date: string) => void;
    onChangeMonth: (month: string) => void;
}

type DayMark = {
    marked?: boolean;
    dotColor?: string;
    selected?: boolean;
    selectedColor?: string;
};

export default function CalendarView({selectedDate, calendarSummary, onHandleSelectedDate, onChangeMonth}: CalendarViewProps) {
    // key, value 타입의 객체
    const markedDates: Record<string, DayMark> = {};

    // 일 별 할 일이 있는 일에 전체 완료 및 미완료 여부를 표시
    for (const day of calendarSummary ?? []) {

        const allCompleted = day.totalCount === day.completedCount;

        markedDates[day.todoDate] = {
            marked: true,
            dotColor: allCompleted ? 'green' : 'red'
        };
    }

    markedDates[selectedDate] = {
        ...markedDates[selectedDate],
        selected: true,
        selectedColor: "#007AFF"
    };

    return (
        <View>
            <Calendar
                initialDate={selectedDate}
                onDayPress={(day) => onHandleSelectedDate(day.dateString)}
                markedDates={markedDates}
                onMonthChange={(day) => onChangeMonth(day.dateString.slice(0, 7))}
            />
        </View>
    )
}