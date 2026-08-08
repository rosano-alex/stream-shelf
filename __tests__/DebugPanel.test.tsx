import { act, fireEvent, render } from '@testing-library/react-native';
import React from 'react';

import { DebugPanel } from '../src/debug/DebugPanel';
import { createLogger } from '../src/logging/logger';
import { createPerfMonitor } from '../src/logging/performance';
import { useDebugStore } from '../src/store/debugStore';

const seededLogger = () => {
  let time = new Date(2026, 0, 1, 9, 30, 0, 0).getTime();
  const log = createLogger({ mirrorToConsole: false, now: () => (time += 1000) });
  log.info('app', 'Stream Shelf started');
  log.debug('catalog', 'fetchRails → request started');
  log.error('network', 'fetchRails failed after 812ms: The catalog service is unavailable.');
  log.info('my-list', 'Added "Skyfall" to My List');
  return log;
};

describe('DebugPanel', () => {
  beforeEach(() => {
    useDebugStore.setState({ visible: false, activeTab: 'logs' });
  });

  it('renders nothing while hidden', () => {
    const { queryByTestId } = render(<DebugPanel log={seededLogger()} />);

    expect(queryByTestId('debug-panel')).toBeNull();
  });

  it('shows trace statements with timestamps, newest first', () => {
    useDebugStore.setState({ visible: true });
    const { getByTestId, getByText } = render(<DebugPanel log={seededLogger()} />);

    const list = getByTestId('debug-list-logs');
    const messages = list.props.data.map((entry: any) => entry.message);
    expect(messages[0]).toBe('Added "Skyfall" to My List'); // newest first
    expect(messages).toHaveLength(4);

    // Timestamp is rendered alongside the entry.
    getByText('09:30:01.000');
    getByText('Stream Shelf started');
  });

  it('live-updates when new entries are logged', async () => {
    useDebugStore.setState({ visible: true });
    const log = seededLogger();
    const { findByText } = render(<DebugPanel log={log} />);

    act(() => {
      log.warn('my-list', 'Failed to persist list to storage');
    });

    await findByText('Failed to persist list to storage');
  });

  it('shows only network errors on the Network tab', () => {
    useDebugStore.setState({ visible: true });
    const { getByTestId } = render(<DebugPanel log={seededLogger()} />);

    fireEvent.press(getByTestId('debug-tab-network'));

    const list = getByTestId('debug-list-network');
    const entries = list.props.data;
    expect(entries).toHaveLength(1);
    expect(entries[0].tag).toBe('network');
    expect(entries[0].message).toContain('fetchRails failed');
  });

  it('explains an empty Network tab', () => {
    useDebugStore.setState({ visible: true });
    const log = createLogger({ mirrorToConsole: false });
    log.info('app', 'started');
    const { getByTestId } = render(<DebugPanel log={log} />);

    fireEvent.press(getByTestId('debug-tab-network'));

    expect(getByTestId('debug-empty').props.children).toContain('No network errors');
  });

  it('shows performance metrics on the Performance tab', () => {
    useDebugStore.setState({ visible: true });
    const perf = createPerfMonitor();
    perf.recordRequest(100, true);
    perf.recordRequest(200, false);

    const { getByTestId, getByText } = render(
      <DebugPanel log={seededLogger()} perf={perf} />,
    );

    fireEvent.press(getByTestId('debug-tab-performance'));

    getByTestId('debug-perf');
    getByText('Uptime');
    getByText('FPS (avg 60s)');
    getByText('Failure rate');
    getByText('50%'); // 1 of 2 requests failed
    getByText('150 ms'); // average latency
  });

  it('closes via the Close button, updating the shared debug store', () => {
    useDebugStore.setState({ visible: true });
    const { getByTestId, queryByTestId } = render(<DebugPanel log={seededLogger()} />);

    fireEvent.press(getByTestId('debug-close'));

    expect(useDebugStore.getState().visible).toBe(false);
    expect(queryByTestId('debug-panel')).toBeNull();
  });
});
