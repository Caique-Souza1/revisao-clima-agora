import { View, Text, StyleSheet } from "react-native";
import type { DailyForecast } from "../api";
import {
  formatDate,
  formatTemperature,
  weatherInfo,
  type TemperatureUnit,
} from "../utils";
import { colors, radius, shadow } from "../theme";

type Props = {
  day: DailyForecast;
  unit: TemperatureUnit;
  isToday: boolean;
  weekMin: number;
  weekMax: number;
};

// TODO Questão 08: implement this component.
export default function DayItem({
  day,
  unit,
  isToday,
  weekMin,
  weekMax,
}: Props) {
  const range = weekMax - weekMin;
  const left = range === 0 ? 0 : ((day.min - weekMin) / range) * 100;
  const width = range === 0 ? 0 : ((day.max - day.min) / range) * 100;
  return (
    <View style={styles.card}>
      <View style={styles.dayView}>
        <Text style={styles.cardText}>{isToday ? "Hoje" : formatDate(day.date)}</Text>
        <Text>💧 {day.rainChance}%</Text>
      </View>
      <Text>{weatherInfo(day.weatherCode).emoji}</Text>
      <Text>{formatTemperature(day.min, unit)}</Text>
      <View style={styles.track}>
        <View
          style={[styles.fill, { left: `${left}%`, width: `${width}%` }]}
        />
      </View>
      <Text>{formatTemperature(day.max, unit)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: 14,
    marginBottom: 10,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow,
  },
  track: {
    flex: 1,
    height: 8,
    position: "relative",
    borderRadius: radius.pill,
    backgroundColor: colors.border,
    overflow: "visible",
  },
  fill: {
    position: "absolute",
    top: 0,
    bottom: 0,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
  },
  cardText: {
    fontWeight: "bold",
  },
  dayView: {
    flexDirection: "column",
    gap: 14,
  },
});
