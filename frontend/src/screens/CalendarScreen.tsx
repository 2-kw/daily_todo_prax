import {View} from "react-native";
import {CalendarHeader} from "../component/calendar/CalendarHeader";
import CalendarView from "../component/calendar/CalendarView";

type CalendarScreenProps = {
    selectedDate: string;
    onHandleSelectedDate: (date: string) => void;
    onOpenTodo: () => void;
}

export default function CalendarScreen({selectedDate, onHandleSelectedDate, onOpenTodo}: CalendarScreenProps) {
  return (
    <View>
      <CalendarHeader
          selectedDate={selectedDate}
          onOpenTodo={onOpenTodo}
      />
      <CalendarView
          selectedDate={selectedDate}
          onHandleSelectedDate={onHandleSelectedDate}
      />
    </View>
  );
}