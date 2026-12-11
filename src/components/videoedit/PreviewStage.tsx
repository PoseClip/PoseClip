import React, { useMemo } from 'react';
import { StyleProp, TextStyle, View, ViewStyle } from 'react-native';
import { FigureStage } from '@/components/feed';
import { Text } from '@/theme/Text';
import { color, font } from '@/theme/tokens';
import { Adjustments, filterPalette, isNeutral } from './filters';
import { CAPTION_SAMPLE, Clip, DAYS, DAY_LABELS, LOOK, SIZES, STEPS, TAGGED_PIECES, TextLayer, TextStyleChoice, colorHex, fontStyleFor, isDarkText, overlayTitle } from './model';
import { EditorSnapshot } from './useEditor';
import { dashedOutline, shadowText } from './bits';

export interface PreviewStageProps {
  /** The clip on screen: the one under the playhead while playing, else the selected one. */
  clip: Clip;
  /** Whether that clip is the selected one (text layers for "This clip" follow the selection). */
  selectedClip: Clip;
  s: EditorSnapshot;
  /** Seconds into the video; drives the GRWM timer and ticks. */
  head: number;
  total: number;
  width?: number;
  height?: number;
  style?: StyleProp<ViewStyle>;
}

/**
 * The 198 × 352 preview: the figure on its stage with the template overlay,
 * text layers, the draft being typed and the caption line, all placed as the
 * design places them. No video exists yet, so FigureStage stands in; a player
 * drops in behind the overlays later.
 */
export function PreviewStage({ clip, selectedClip, s, head, total, width = 198, height = 352, style }: PreviewStageProps) {
  const { filter, bri, con, warm } = s;
  const palette = useMemo(() => {
    const adj: Adjustments = { filter, bri, con, warm };
    return isNeutral(adj) ? LOOK : filterPalette(LOOK, adj);
  }, [filter, bri, con, warm]);
  const tpl = s.tpl;
  const title = overlayTitle(tpl);
  const hasOverlay = tpl !== 'none';
  const elapsed = head + 1.2;
  const stepList = STEPS.filter((x) => s.steps[x]);
  const doneCount = Math.max(1, Math.min(stepList.length, Math.round((elapsed / Math.max(total, 0.1)) * stepList.length)));
  const dayLabelsOn = DAY_LABELS.filter((x) => s.dayl[x]);
  const selIndex = s.clips.findIndex((c) => c.id === selectedClip.id);
  const dayLabel = dayLabelsOn[Math.max(0, selIndex) % Math.max(1, dayLabelsOn.length)] ?? '';
  const layers = s.texts.filter((x) => x.span === 'Whole video' || x.clipId === selectedClip.id);
  const editing = s.edit !== null ? s.texts[s.edit] : undefined;
  const draftStyle: TextStyleChoice = editing ?? {
    f: s.tf,
    z: s.tsz,
    c: s.tcol,
    b: s.tbg,
  };
  const showDraft = !!s.draft.trim() && s.edit === null;

  const aria = `Preview, ${clip.label} clip${hasOverlay ? `, ${title} overlay` : ''}${s.caps ? ', captions on' : ''}`;

  return (
    <View accessible accessibilityRole="image" accessibilityLabel={aria} style={style}>
      <FigureStage
        angle={clip.angle}
        jacket={palette.jacket}
        shirt={palette.shirt}
        trouser={palette.trouser}
        shoe={palette.shoe}
        skin={palette.skin}
        background={palette.background}
        floor={palette.floor}
        floorHeight="17%"
        style={{ width, height, borderRadius: 18 }}
      >
        {hasOverlay ? (
          <View
            pointerEvents="none"
            style={{
              position: 'absolute',
              left: 10,
              right: 10,
              ...(s.pos === 'Top' ? { top: 12 } : { bottom: 44 }),
              alignItems: 'flex-start',
              gap: 6,
              zIndex: 3,
            }}
          >
            <OverlayTitle s={s} text={`${title}${tpl === 'ootw' ? ` · ${DAYS[s.day]}` : ''}`} />
            {tpl === 'ootw' && s.strip ? <WeekStrip day={s.day} /> : null}
            {tpl === 'grwm' && s.timer ? (
              <Text
                size={11}
                color={color.paper}
                style={{
                  paddingVertical: 2,
                  paddingHorizontal: 6,
                  borderRadius: 4,
                  backgroundColor: 'rgba(0,0,0,.55)',
                  fontVariant: ['tabular-nums'],
                }}
              >
                {`⏱ ${Math.max(1, Math.round(elapsed * 2))} min in`}
              </Text>
            ) : null}
          </View>
        ) : null}

        {tpl === 'grwm' ? (
          <View
            pointerEvents="none"
            accessibilityRole="list"
            style={{
              position: 'absolute',
              left: 10,
              top: '46%',
              gap: 4,
              zIndex: 3,
              alignItems: 'flex-start',
            }}
          >
            {stepList.map((x, i) => {
              const done = i < doneCount;
              return (
                <Text
                  key={x}
                  size={11}
                  color={done ? color.ink : color.paper}
                  style={{
                    paddingVertical: 2,
                    paddingHorizontal: 6,
                    borderRadius: 4,
                    backgroundColor: done ? color.paper : 'rgba(0,0,0,.5)',
                  }}
                >
                  {`${done ? '✓' : '○'} ${x}`}
                </Text>
              );
            })}
          </View>
        ) : null}

        {tpl === 'fit' || tpl === 'shop'
          ? TAGGED_PIECES.map((p) => (
              <Text
                key={p.label}
                size={11}
                lineHeight={1.2}
                color={color.ink}
                style={{
                  position: 'absolute',
                  top: p.top,
                  left: p.left,
                  zIndex: 3,
                  maxWidth: '62%',
                  paddingVertical: 3,
                  paddingHorizontal: 6,
                  borderRadius: 4,
                  backgroundColor: 'rgba(255,255,255,.92)',
                }}
              >
                {`${tpl === 'shop' ? '◉ ' : ''}${p.label}${s.prices ? ` · ${p.price}` : ''}`}
              </Text>
            ))
          : null}

        {tpl === 'ba' ? (
          <>
            <View
              pointerEvents="none"
              style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                left: '50%',
                width: 2,
                marginLeft: -1,
                backgroundColor: color.paper,
                zIndex: 3,
              }}
            />
            <Text
              size={11}
              letterSpacing={1.5}
              uppercase
              color={color.paper}
              style={{
                position: 'absolute',
                bottom: 44,
                left: 8,
                zIndex: 3,
                paddingVertical: 2,
                paddingHorizontal: 6,
                backgroundColor: color.ink,
              }}
            >
              Before
            </Text>
            <Text
              size={11}
              letterSpacing={1.5}
              uppercase
              color={color.ink}
              style={{
                position: 'absolute',
                bottom: 44,
                right: 8,
                zIndex: 3,
                paddingVertical: 2,
                paddingHorizontal: 6,
                backgroundColor: color.paper,
              }}
            >
              After
            </Text>
          </>
        ) : null}

        {tpl === 'day' && dayLabelsOn.length ? (
          <Text
            size={12}
            weight={600}
            color={color.ink}
            style={{
              position: 'absolute',
              left: 10,
              top: '46%',
              zIndex: 3,
              paddingVertical: 3,
              paddingHorizontal: 8,
              backgroundColor: color.paper,
            }}
          >
            {dayLabel}
          </Text>
        ) : null}

        <View
          pointerEvents="none"
          style={{
            position: 'absolute',
            left: 8,
            right: 8,
            top: '50%',
            zIndex: 3,
            alignItems: 'center',
            gap: 6,
          }}
        >
          {layers.map((x) => (
            <TextLayerView key={x.id} layer={x} outlined={editing?.id === x.id} />
          ))}
          {showDraft ? <TextLayerView layer={{ ...draftStyle, t: s.draft.trim() }} outlined outlineOpacity={0.9} /> : null}
        </View>

        {s.caps ? <Caption s={s} /> : null}
      </FigureStage>
    </View>
  );
}

/** The template title in the Clean, Bold or Editorial style, in the chosen title font. */
function OverlayTitle({ s, text }: { s: EditorSnapshot; text: string }) {
  const edi = s.style === 'Editorial';
  const bold = s.style === 'Bold';
  const base: TextStyle = edi
    ? {
        fontFamily: 'Georgia',
        fontStyle: 'italic',
        fontSize: 22,
        lineHeight: 23,
        color: color.paper,
        ...shadowText('rgba(0,0,0,.5)', 6, 1),
      }
    : bold
      ? {
          paddingVertical: 4,
          paddingHorizontal: 8,
          backgroundColor: color.ink,
          color: color.paper,
          fontSize: 13,
          lineHeight: 17,
          fontFamily: font.semibold,
          letterSpacing: 2,
          textTransform: 'uppercase',
        }
      : {
          fontSize: 13,
          lineHeight: 17,
          fontFamily: font.semibold,
          letterSpacing: 2,
          textTransform: 'uppercase',
          color: color.paper,
          ...shadowText('rgba(0,0,0,.55)', 6, 1),
        };
  const fontOverride: TextStyle =
    s.ovFont !== 'Classic'
      ? {
          ...fontStyleFor(s.ovFont),
          ...(s.ovFont === 'Bold block'
            ? {}
            : {
                textTransform: 'none',
                letterSpacing: 0,
                fontSize: edi ? 22 : 16,
                lineHeight: edi ? 23 : 20,
              }),
        }
      : {};
  return <Text style={[base, fontOverride]}>{text}</Text>;
}

/** Mon to Sun as seven 18 pt dots: today white, past days faint, days to come outlined. */
function WeekStrip({ day }: { day: number }) {
  return (
    <View style={{ flexDirection: 'row', gap: 3 }}>
      {DAYS.map((d, i) => {
        const dot: ViewStyle = i === day ? { backgroundColor: color.paper } : i < day ? { backgroundColor: 'rgba(255,255,255,.45)' } : { borderWidth: 1, borderColor: 'rgba(255,255,255,.7)' };
        return (
          <View
            key={d}
            style={[
              {
                width: 18,
                height: 18,
                borderRadius: 9,
                alignItems: 'center',
                justifyContent: 'center',
              },
              dot,
            ]}
          >
            <Text size={11} weight={600} lineHeight={1} color={i <= day ? color.ink : color.paper}>
              {d[0]}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

/** One text layer, styled as the design's layerS(): font, size, color, and Box / Outline / None background. */
function TextLayerView({ layer, outlined, outlineOpacity = 1 }: { layer: TextStyleChoice & Pick<TextLayer, 't'>; outlined?: boolean; outlineOpacity?: number }) {
  const hex = colorHex(layer.c);
  const dark = isDarkText(layer.c);
  const size = SIZES[layer.z];
  const bg: TextStyle =
    layer.b === 'Box'
      ? {
          paddingVertical: 3,
          paddingHorizontal: 8,
          backgroundColor: dark ? color.paper : 'rgba(0,0,0,.7)',
        }
      : layer.b === 'Outline'
        ? shadowText(dark ? '#FFFFFF' : '#000000', 2)
        : shadowText('rgba(0,0,0,.6)', 4, 1);
  const text = (
    <Text size={size} lineHeight={1.15} color={hex} align="center" style={[{ maxWidth: '100%' }, fontStyleFor(layer.f), bg]}>
      {layer.t}
    </Text>
  );
  if (!outlined) return text;
  return <View style={dashedOutline(outlineOpacity)}>{text}</View>;
}

/** The auto-caption line along the bottom, in the Box, Outline or Minimal style. */
function Caption({ s }: { s: EditorSnapshot }) {
  const style: TextStyle =
    s.capStyle === 'Box'
      ? {
          paddingVertical: 3,
          paddingHorizontal: 6,
          backgroundColor: 'rgba(0,0,0,.72)',
        }
      : s.capStyle === 'Outline'
        ? { fontFamily: font.semibold, ...shadowText('#000000', 2) }
        : shadowText('rgba(0,0,0,.7)', 4, 1);
  return (
    <Text size={12} lineHeight={1.3} color={color.paper} align="center" style={[{ position: 'absolute', left: 10, right: 10, bottom: 12, zIndex: 4 }, style]}>
      {CAPTION_SAMPLE[s.lang]}
    </Text>
  );
}
