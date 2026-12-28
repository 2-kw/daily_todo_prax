import {Text, View} from "react-native";

type ProgressCardProps = {
    totalCount: number;
    completedCount: number;
    completedRate: number;
};

export default function ProgressCard({completedRate, totalCount, completedCount}: ProgressCardProps) {
  return (
      <View>
          <Text>달성률</Text>
          <Text>{totalCount}개 중 {completedCount}개 완료</Text>
        <View
            accessibilityRole="progressbar"
            accessibilityValue={{min: 0, max: 100, now: completedRate}}
        >
            <Text>{completedRate}%</Text>
        </View>
      </View>
  )
}