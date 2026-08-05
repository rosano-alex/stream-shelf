import { act, fireEvent, render } from '@testing-library/react-native';
import React from 'react';

import { PreviewScreen } from '../src/screens/PreviewScreen';
import { fakeNavigation } from './testUtils';

const renderPreview = () => {
  const navigation = fakeNavigation();
  const utils = render(
    <PreviewScreen
      navigation={navigation}
      route={
        {
          key: 'preview',
          name: 'Preview',
          params: { title: 'Skyfall', videoUrl: 'https://example.com/skyfall.mp4' },
        } as any
      }
    />,
  );
  return { ...utils, navigation };
};

describe('PreviewScreen', () => {
  it('plays the requested clip fullscreen with a loading state', () => {
    const { getByTestId, getByText } = renderPreview();

    expect(getByTestId('video-player').props.source).toEqual({
      uri: 'https://example.com/skyfall.mp4',
    });
    getByTestId('preview-loading');
    getByText('Skyfall — Preview');

    act(() => getByTestId('video-player').props.onLoad());
    expect(() => getByTestId('preview-loading')).toThrow();
  });

  it('goes back via the Back button', () => {
    const { getByTestId, navigation } = renderPreview();

    fireEvent.press(getByTestId('preview-back'));

    expect(navigation.goBack).toHaveBeenCalled();
  });

  it('goes back automatically when playback ends', () => {
    const { getByTestId, navigation } = renderPreview();

    act(() => getByTestId('video-player').props.onEnd());

    expect(navigation.goBack).toHaveBeenCalled();
  });

  it('shows the error experience when playback fails, and can retry', () => {
    const { getByTestId, getByText, queryByTestId } = renderPreview();

    act(() => getByTestId('video-player').props.onError({ error: 'boom' }));

    getByText('Playback failed');
    expect(queryByTestId('video-player')).toBeNull();

    fireEvent.press(getByTestId('retry-button'));
    expect(getByTestId('video-player')).toBeTruthy();
  });
});
