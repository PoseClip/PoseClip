# POSECLIP · Design tokens

Machine-readable copy: `tokens.json`. These are the values most used across the iPhone screens. When a screen file uses a different value, the screen file wins: match the screen.

## Color

- ink: `#1A1A1A`
- oxblood: `#8E2A22`
- paper: `#FFFFFF`
- sub: `#5F5F5B`
- body: `#3A3A37`
- line: `#E6E6E3`
- lineStrong: `#D0D0CC`
- surface: `#F2F1EE`
- field: `#F2F2EF`
- sand: `#E4DDCD`
- stone: `#CBCBC7`
- muted: `#8F8F8A`
- success: `#2E7D4F`
- warning: `#D4512A`
- darkSurface: `#111111`
- placeholder: `#6B6B66`

## Font

- family: `Jost`
- **weights**
  - light: `300`
  - regular: `400`
  - medium: `500`
  - semibold: `600`
- sizesPt: 11, 12, 13, 14, 15, 16, 17, 18, 20, 22, 24, 26, 30, 32, 34, 40
- minimumPt: `11`
- labels: `11 pt, uppercase, letter-spacing 1.2–1.5 pt`
- display: `34 pt light (300) for screen titles`

## Radius

- pill: `27`
- button: `26`
- card: `14`
- tile: `16`
- chip: `17`
- field: `22`
- small: `6`

## Spacing

- screenSide: `16`
- gaps: 2, 3, 4, 6, 8, 10, 12, 14, 16, 18

## SafeArea

- top: `59`
- bottom: `34`
- screen: 390, 844

## TabBar

- items: Feed, Runway, + (shoot), Editorial, Me

## Motion

- **snappy**
  - ms: `380`
  - use: `presses, toggles, chips, tab bar`
  - curve: `linear() spring, no visible overshoot`
- **smooth**
  - ms: `610`
  - use: `screens, sheets, rows rising in; the house default`
- **bouncy**
  - ms: `760`
  - use: `switch knobs and the shoot button, one soft overshoot`
- press: `scale 0.97 on press`
- stagger: `children rise 14 pt and fade in, 45 ms apart`
- sheet: `slides up from 100%`
- reduceMotion: `no rise, sheet or fade animations`

## Look

An editorial, magazine-style look: ink on white, oxblood as the one accent, Jost Light for big titles, and small uppercase tracked labels. Product photos and looks run full bleed. The angle ring logo (Angle-Clip) is in `design/LogoAngleClip`, `LogoIcon` and `LogoPrimary`.
