import React from 'react';
import { Text, View } from 'react-native';

import { formatUptime, type PerfSnapshot } from '../../logging/performance';
import { PerfTile } from './PerfTile';
import { styles } from './style.PerformanceTab';

export function PerformanceTab({ snapshot }: { snapshot: PerfSnapshot }) {
  const { fps, requests } = snapshot;
  const showFps = (value: number | null) => (value === null ? '—' : `${value}`);
  const showMs = (value: number | null) => (value === null ? '—' : `${value} ms`);

  return (
    <View style={styles.perfWrap} testID="debug-perf">
      <Text style={styles.perfSection}>Runtime</Text>
      <View style={styles.perfGrid}>
        <PerfTile label="Uptime" value={formatUptime(snapshot.uptimeMs)} />
        <PerfTile label="FPS (now)" value={showFps(fps.current)} />
        <PerfTile label="FPS (avg 60s)" value={showFps(fps.average)} />
        <PerfTile label="FPS (min)" value={showFps(fps.min)} />
      </View>

      <Text style={styles.perfSection}>Catalog requests</Text>
      <View style={styles.perfGrid}>
        <PerfTile label="Total" value={`${requests.total}`} />
        <PerfTile label="Succeeded" value={`${requests.succeeded}`} />
        <PerfTile
          label="Failed"
          value={`${requests.failed}`}
          alert={requests.failed > 0}
        />
        <PerfTile
          label="Failure rate"
          value={`${Math.round(requests.failureRate * 100)}%`}
          alert={requests.failureRate > 0.25}
        />
        <PerfTile label="Avg latency" value={showMs(requests.averageDurationMs)} />
        <PerfTile label="Last latency" value={showMs(requests.lastDurationMs)} />
      </View>
    </View>
  );
}
