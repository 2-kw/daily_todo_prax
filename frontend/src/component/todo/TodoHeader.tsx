import {Switch, Text, View} from "react-native";

type DarkModeProps = {
    isDarkMode: boolean
    onChangeTheme: () => void
};

type TodoHeader = {
    selectedDate: string;
}

export default function TodoHeader({isDarkMode, onChangeTheme, selectedDate}: DarkModeProps & TodoHeader) {
  return (
      <View>
          <Text>{selectedDate}</Text>
          <Text>DAILY TODO</Text>
          <Text>다크 모드</Text>
          <Switch
            onValueChange={onChangeTheme}
            value={isDarkMode}
          />
      </View>
  )
}