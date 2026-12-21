import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { EARNINGS_COLORS } from '../services/earningsService';

const Y_LABELS = ['250', '200', '150', '100', '50', '0'];
const MAX_VALUE = 250;

const getPlotCoordinates = (points, width, height) =>
  points.map((point, index) => {
    const value = Math.max(0, Math.min(MAX_VALUE, Number(point.value) || 0));
    const x =
      points.length === 1 ? width / 2 : (index * width) / (points.length - 1);

    return {
      x,
      y: height * (1 - value / MAX_VALUE),
    };
  });

const getCurveSegments = coordinates => {
  const segments = [];
  const samplesPerCurve = 10;

  for (let index = 0; index < coordinates.length - 1; index += 1) {
    const previous = coordinates[Math.max(index - 1, 0)];
    const start = coordinates[index];
    const end = coordinates[index + 1];
    const next = coordinates[Math.min(index + 2, coordinates.length - 1)];
    const control1 = {
      x: start.x + (end.x - previous.x) / 6,
      y: start.y + (end.y - previous.y) / 6,
    };
    const control2 = {
      x: end.x - (next.x - start.x) / 6,
      y: end.y - (next.y - start.y) / 6,
    };
    let last = start;

    for (let sample = 1; sample <= samplesPerCurve; sample += 1) {
      const t = sample / samplesPerCurve;
      const inverseT = 1 - t;
      const current = {
        x:
          inverseT ** 3 * start.x +
          3 * inverseT ** 2 * t * control1.x +
          3 * inverseT * t ** 2 * control2.x +
          t ** 3 * end.x,
        y:
          inverseT ** 3 * start.y +
          3 * inverseT ** 2 * t * control1.y +
          3 * inverseT * t ** 2 * control2.y +
          t ** 3 * end.y,
      };
      const dx = current.x - last.x;
      const dy = current.y - last.y;
      const length = Math.sqrt(dx ** 2 + dy ** 2);

      segments.push({
        width: length,
        left: (last.x + current.x - length) / 2,
        top: (last.y + current.y) / 2 - 0.75,
        angle: `${Math.atan2(dy, dx)}rad`,
      });
      last = current;
    }
  }

  return segments;
};

const EarningsChart = ({
  filters = ['Today', 'Past Week', 'Past Month', 'Custom'],
  selectedFilter = 'Past Week',
  onSelectFilter,
  points = [],
}) => {
  const [plotSize, setPlotSize] = useState({ width: 0, height: 0 });
  const plotCoordinates = getPlotCoordinates(
    points,
    Math.max(plotSize.width - 1, 0),
    plotSize.height,
  );
  const curveSegments = getCurveSegments(plotCoordinates);

  return (
    <View style={styles.card}>
      {/* Filter pills */}
      <View style={styles.filterRow}>
        {filters.map(filter => {
          const active = filter === selectedFilter;
          return (
            <TouchableOpacity
              key={filter}
              style={[styles.filterPill, active && styles.filterPillActive]}
              onPress={() => onSelectFilter && onSelectFilter(filter)}
              activeOpacity={0.8}
            >
              <Text
                style={[styles.filterText, active && styles.filterTextActive]}
              >
                {filter}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Chart grid */}
      <View style={styles.chartBody}>
        <View style={styles.yAxis}>
          {Y_LABELS.map(label => (
            <Text key={label} style={styles.axisLabel}>
              {label}
            </Text>
          ))}
        </View>

        <View
          style={styles.gridArea}
          onLayout={({ nativeEvent: { layout } }) => {
            setPlotSize(current =>
              current.width === layout.width && current.height === layout.height
                ? current
                : { width: layout.width, height: layout.height },
            );
          }}
        >
          {/* Horizontal grid lines */}
          {Y_LABELS.map((label, index) => (
            <View
              key={`h-${label}`}
              style={[
                styles.hGridLine,
                index === Y_LABELS.length - 1
                  ? styles.hGridLineBottom
                  : { top: `${(index / (Y_LABELS.length - 1)) * 100}%` },
              ]}
            />
          ))}

          {/* Vertical grid lines */}
          {plotCoordinates.map((coordinate, index) => (
            <View
              key={`v-${index}`}
              style={[
                styles.vGridLine,
                {
                  left: Math.min(coordinate.x, Math.max(plotSize.width - 1, 0)),
                },
              ]}
            />
          ))}

          {/* Smooth line and data points */}
          <View pointerEvents="none" style={styles.curveOverlay}>
            {curveSegments.map((segment, index) => (
              <View
                key={`curve-${index}`}
                style={[
                  styles.curveSegment,
                  {
                    width: segment.width,
                    left: segment.left,
                    top: segment.top,
                    transform: [{ rotate: segment.angle }],
                  },
                ]}
              />
            ))}
          </View>
          <View pointerEvents="none" style={styles.dataOverlay}>
            {points.map((point, index) => {
              const coordinate = plotCoordinates[index];
              if (!coordinate) return null;

              return (
                <React.Fragment key={point.day}>
                  <View
                    style={[
                      styles.dataDot,
                      {
                        left: coordinate.x - 2.5,
                        top: coordinate.y - 2.5,
                      },
                    ]}
                  />
                  {point.highlight ? (
                    <View
                      style={[
                        styles.tooltipBadge,
                        {
                          left: coordinate.x - 18,
                          top: coordinate.y - 28,
                        },
                      ]}
                    >
                      <Text style={styles.tooltipText}>{point.highlight}</Text>
                    </View>
                  ) : null}
                </React.Fragment>
              );
            })}
          </View>
        </View>
      </View>

      {/* X-axis */}
      <View style={styles.xAxis}>
        {points.map((point, index) => {
          const coordinate = plotCoordinates[index];
          const left =
            index === 0
              ? 0
              : index === points.length - 1
              ? Math.max(plotSize.width - 31, 0)
              : (coordinate?.x || 0) - 15;

          return (
            <Text
              key={`x-${point.day}`}
              style={[styles.axisLabel, styles.xAxisLabel, { left }]}
            >
              {point.day}
            </Text>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: EARNINGS_COLORS.white,
    borderRadius: 12,
    padding: 15,
    borderWidth: 1,
    borderColor: EARNINGS_COLORS.border,
  },
  filterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 6,
    marginBottom: 14,
  },
  filterPill: {
    flex: 1,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: EARNINGS_COLORS.coral,
    backgroundColor: EARNINGS_COLORS.white,
    alignItems: 'center',
  },
  filterPillActive: {
    backgroundColor: EARNINGS_COLORS.coral,
  },
  filterText: {
    fontSize: 11.5,
    fontWeight: '500',
    color: EARNINGS_COLORS.textPrimary,
  },
  filterTextActive: {
    color: EARNINGS_COLORS.white,
    fontWeight: '600',
  },
  chartBody: {
    flexDirection: 'row',
    height: 124,
  },
  yAxis: {
    width: 28,
    justifyContent: 'space-between',
    paddingVertical: 0,
  },
  axisLabel: {
    fontSize: 10.5,
    color: '#B8B8BE',
  },
  gridArea: {
    flex: 1,
    borderLeftWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#DADAE0',
    position: 'relative',
  },
  hGridLine: {
    position: 'absolute',
    height: 1,
    backgroundColor: '#E1E1E5',
    width: '100%',
  },
  hGridLineBottom: {
    bottom: 0,
  },
  vGridLine: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 1,
    backgroundColor: '#E1E1E5',
  },
  dataDot: {
    position: 'absolute',
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: EARNINGS_COLORS.coral,
  },
  curveOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  curveSegment: {
    position: 'absolute',
    height: 1.5,
    borderRadius: 1,
    backgroundColor: EARNINGS_COLORS.coral,
  },
  dataOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  tooltipBadge: {
    position: 'absolute',
    width: 36,
    height: 18,
    backgroundColor: EARNINGS_COLORS.coral,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
  },
  tooltipText: {
    color: EARNINGS_COLORS.white,
    fontSize: 9.5,
    fontWeight: '700',
  },
  xAxis: {
    height: 14,
    position: 'relative',
    marginLeft: 28,
    marginTop: 8,
  },
  xAxisLabel: {
    position: 'absolute',
    width: 31,
    textAlign: 'center',
  },
});

export default EarningsChart;
