import {View} from "react-native";
import {Calendar} from "react-native-calendars";

type CalendarViewProps = {
    selectedDate: string;
    onSelectedDate: (date: string) => void;
}

export default function CalendarView({selectedDate, onSelectedDate}: CalendarViewProps) {
    return (
        <View>
            <Calendar
                initialDate={selectedDate}
                onDayPress={(day) => onSelectedDate(day.dateString)}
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