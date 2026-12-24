import {View} from "react-native";
import {ActionButton} from "../../common/ActionButton";

type NavigatorButtonProps = {
    onGoToPreviousDay: () => void;
    onGoToToday: () => void;
    onGoToNextDay: () => void;
    onOpenCalendar: () => void;
}

export default function DateNavigator({onGoToPreviousDay, onGoToToday, onGoToNextDay, onOpenCalendar}: NavigatorButtonProps) {
  return (
    <View>
        <ActionButton
            title="이전 날"
            onPress={onGoToPreviousDay}
        />
        <ActionButton
            title="오늘"
            onPress={onGoToToday}
        />
        <ActionButton
            title="다음 날"
            onPress={onGoToNextDay}
        />
        <ActionButton
            title="달력"
            onPress={onOpenCalendar}
        />
    </View>
  )
}