import React from 'react';
import { render, screen } from '@testing-library/react-native';
import { Pressable, View } from 'react-native';

test('probe disabled', () => {
  render(
    <View>
      <Pressable disabled={true} accessibilityLabel="test-btn" onPress={jest.fn()}>
      </Pressable>
    </View>
  );
  const btn = screen.getByLabelText('test-btn');
  console.log('props.disabled:', btn.props.disabled);
  console.log('props.accessibilityState:', JSON.stringify(btn.props.accessibilityState));
});
