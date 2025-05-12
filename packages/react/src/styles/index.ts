import { colors, fonts, fontSizes, fontWeights, lineHeights, radii, shadows, space, zIndices } from "@favo/tokens";
import { createStitches, defaultThemeMap } from "@stitches/react";

export const { styled, css, globalCss, keyframes, getCssText, theme, createTheme, config } = createStitches({
  themeMap: {
    ...defaultThemeMap,
    height: 'space',
    width: 'space',
  },
  theme: {
    colors: colors,
    fontSizes: fontSizes,
    lineHeights: lineHeights,
    fonts: fonts,
    fontWeights: fontWeights,
    radii: radii,
    space: space,
    shadows: shadows,
    zIndices: zIndices,
  }
})