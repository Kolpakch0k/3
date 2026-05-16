// Чёрно-белый график на основе react-native-chart-kit.
// Все цвета принудительно переопределены.
import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { COLORS } from '../../utils/colors';

const screenWidth = Dimensions.get('window').width;

const chartConfig = {
  backgroundColor: COLORS.white,
  backgroundGradientFrom: COLORS.white,
  backgroundGradientTo: COLORS.white,
  decimalPlaces: 0,
  color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
  labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
  propsForBackgroundLines: {
    stroke: COLORS.black,
    strokeOpacity: 0.1,
  },
  propsForDots: {
    r: '3',
    strokeWidth: '1',
    stroke: COLORS.black,
    fill: COLORS.black,
  },
  fillShadowGradient: COLORS.black,
  fillShadowGradientOpacity: 0.1,
  // chart-kit требует from/to для shadow gradient, обнуляем:
  fillShadowGradientFrom: COLORS.black,
  fillShadowGradientFromOpacity: 0.1,
  fillShadowGradientTo: COLORS.white,
  fillShadowGradientToOpacity: 0,
  useShadowColorFromDataset: false,
  strokeWidth: 2,
};

export default function BWChart({ title, labels, values }) {
  const safeLabels = labels && labels.length ? labels : ['—'];
  const safeValues = values && values.length ? values : [0];

  return (
    <View style={styles.wrap}>
      {title ? <Text style={styles.title}>{title}</Text> : null}
      <LineChart
        data={{
          labels: safeLabels,
          datasets: [
            {
              data: safeValues,
              color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
              strokeWidth: 2,
            },
          ],
        }}
        width={screenWidth - 48}
        height={200}
        chartConfig={chartConfig}
        bezier
        withInnerLines
        withOuterLines={false}
        withVerticalLines={false}
        style={styles.chart}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginVertical: 8 },
  title: {
    color: COLORS.black,
    fontWeight: '700',
    fontSize: 14,
    marginBottom: 8,
  },
  chart: {
    borderWidth: 1,
    borderColor: COLORS.black,
    backgroundColor: COLORS.white,
  },
});
