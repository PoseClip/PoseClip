import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { Button } from '../Button';
import { Press } from '../Press';
import { Switch } from '../Switch';
import { Chip } from '../Chip';
import { Row } from '../Row';
import { Text, Label } from '@/theme/Text';

jest.mock('expo-router', () => ({
  useRouter: () => ({ push: jest.fn(), replace: jest.fn(), navigate: jest.fn(), back: jest.fn(), canGoBack: () => true }),
}));
jest.mock('expo-haptics', () => ({ impactAsync: jest.fn(), selectionAsync: jest.fn(), ImpactFeedbackStyle: { Light: 'light', Medium: 'medium' } }));

describe('Text', () => {
  test('never renders below 11 pt', async () => {
    const { getByText } = await render(<Text size={9}>tiny</Text>);
    const style = getByText('tiny').props.style;
    const flat = Array.isArray(style) ? Object.assign({}, ...style.flat()) : style;
    expect(flat.fontSize).toBe(11);
  });
  test('maps weights to Jost font files', async () => {
    const { getByText } = await render(<Label weight={600}>hi</Label>);
    const flat = Object.assign({}, ...[getByText('hi').props.style].flat(2));
    expect(flat.fontFamily).toBe('Jost_600SemiBold');
    expect(flat.textTransform).toBe('uppercase');
  });
});

describe('Press', () => {
  test('grows a small visual to a 44 × 44 hit area', async () => {
    const { getByLabelText } = await render(
      <Press accessibilityLabel="Close">
        <Text>x</Text>
      </Press>,
    );
    const el = getByLabelText('Close');
    await fireEvent(el, 'layout', { nativeEvent: { layout: { width: 24, height: 24 } } });
    expect(getByLabelText('Close').props.hitSlop).toEqual({ top: 10, bottom: 10, left: 10, right: 10 });
  });
  test('leaves a large visual alone', async () => {
    const { getByLabelText } = await render(
      <Press accessibilityLabel="Big">
        <Text>x</Text>
      </Press>,
    );
    await fireEvent(getByLabelText('Big'), 'layout', { nativeEvent: { layout: { width: 52, height: 52 } } });
    expect(getByLabelText('Big').props.hitSlop).toBeUndefined();
  });
  test('reports disabled state to assistive tech', async () => {
    const { getByLabelText } = await render(
      <Press accessibilityLabel="Go" disabled>
        <Text>x</Text>
      </Press>,
    );
    expect(getByLabelText('Go').props.accessibilityState.disabled).toBe(true);
  });
});

describe('Button', () => {
  test('renders the design copy and fires onPress', async () => {
    const onPress = jest.fn();
    const { getByText, getByRole } = await render(<Button title="Create account" onPress={onPress} />);
    expect(getByText('Create account')).toBeTruthy();
    await fireEvent.press(getByRole('button'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});

describe('Switch', () => {
  test('is a switch with checked state and toggles', async () => {
    const onChange = jest.fn();
    const { getByRole } = await render(<Switch value={false} onValueChange={onChange} accessibilityLabel="Drop alerts" />);
    const sw = getByRole('switch');
    expect(sw.props.accessibilityState.checked).toBe(false);
    await fireEvent.press(sw);
    expect(onChange).toHaveBeenCalledWith(true);
  });
});

describe('Chip and Row', () => {
  test('chip is a radio with selected state', async () => {
    const { getByRole } = await render(<Chip label="US" selected />);
    expect(getByRole('radio').props.accessibilityState.selected).toBe(true);
  });
  test('row shows value and is tappable when it navigates', async () => {
    const onPress = jest.fn();
    const { getByText, getByRole } = await render(<Row title="Who can message you" value="Everyone" onPress={onPress} />);
    expect(getByText('Everyone')).toBeTruthy();
    await fireEvent.press(getByRole('button'));
    expect(onPress).toHaveBeenCalled();
  });
});
