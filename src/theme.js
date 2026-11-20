import { createTheme } from '@mui/material/styles'

// 소프트 파스텔 클라우드: 레퍼런스(references/cloud-storage/소프트-파스텔-클라우드.md) 기준.
// 배경은 하늘색/크림 파스텔, 글자는 짙은 남색 계열, CTA는 선명한 블루로 대비를 준다.
const theme = createTheme({
  colorSchemes: {
    light: {
      palette: {
        primary: { main: '#3D6EF6', contrastText: '#FFFFFF' },
        secondary: { main: '#4FC9A8', contrastText: '#0C2A22' },
        background: { default: '#EAF4FD', paper: '#FFFFFF' },
        text: { primary: '#1F2430', secondary: '#5C6577' },
        cloud: {
          sky: '#EAF4FD',
          skySoft: '#D6ECFF',
          pink: '#FFD9E6',
          yellow: '#FFF1B8',
          mint: '#CFF5E7',
          lavender: '#E6DEFF',
          cardShadow: 'rgba(61, 110, 246, 0.12)',
        },
      },
    },
    dark: {
      palette: {
        primary: { main: '#6E93FF', contrastText: '#0D1526' },
        secondary: { main: '#4FC9A8', contrastText: '#0C2A22' },
        background: { default: '#121826', paper: '#1B2436' },
        text: { primary: '#EAF0FB', secondary: '#AEB9D1' },
        cloud: {
          sky: '#121826',
          skySoft: '#1C2740',
          pink: '#3B2630',
          yellow: '#3A341E',
          mint: '#1E352F',
          lavender: '#29264A',
          cardShadow: 'rgba(0, 0, 0, 0.35)',
        },
      },
    },
  },
  typography: {
    fontFamily:
      '"Roboto", "Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR", sans-serif',
    h1: { fontSize: 'clamp(2.25rem, 6vw, 3.75rem)', fontWeight: 800, lineHeight: 1.15 },
    h2: { fontSize: 'clamp(1.6rem, 4vw, 2.25rem)', fontWeight: 800, lineHeight: 1.2 },
    h3: { fontSize: '1.15rem', fontWeight: 700 },
    body1: { fontSize: '1rem', lineHeight: 1.7 },
    button: { fontWeight: 700, textTransform: 'none' },
  },
  shape: { borderRadius: 20 },
  spacing: 8,
})

export default theme
