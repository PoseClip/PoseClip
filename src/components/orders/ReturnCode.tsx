import React from 'react';
import { View } from 'react-native';
import Svg, { Rect } from 'react-native-svg';
import { color } from '@/theme/tokens';

/**
 * The checkered return code block from ReturnRequest: 168 pt, 21 pt cells,
 * a 10 pt white border and a hairline outline. Stands in for the UPS QR code.
 */
export function ReturnCode({ size = 168, cell = 21, label = 'Return code' }: { size?: number; cell?: number; label?: string }) {
  const n = Math.ceil(size / cell);
  const cells: React.ReactNode[] = [];
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if ((r + c) % 2 === 0) cells.push(<Rect key={`${r}-${c}`} x={c * cell} y={r * cell} width={cell} height={cell} fill={color.ink} />);
  return (
    <View accessibilityRole="image" accessibilityLabel={label} style={{ width: size + 20, height: size + 20, padding: 10, backgroundColor: color.paper, borderWidth: 1, borderColor: color.line }}>
      <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {cells}
      </Svg>
    </View>
  );
}
