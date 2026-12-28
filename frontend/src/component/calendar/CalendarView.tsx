import {View} from "react-native";
import {Calendar} from "react-native-calendars";

type CalendarViewProps = {
    selectedDate: string;
    onHandleSelectedDate: (date: string) => void;
}

export default function CalendarView({selectedDate, onHandleSelectedDate}: CalendarViewProps) {
    return (
        <View>
            <Calendar
                initialDate={selectedDate}
                onDayPress={(day) => onHandleSelectedDate(day.dateString)}
                markedDates={{
                    [selectedDate]: {
                        selected: true,
                        selectedColor: "#007AFF",
                    }
                }}
            />
        </View>
    )
}