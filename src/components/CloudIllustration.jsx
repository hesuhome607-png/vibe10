import Box from '@mui/material/Box'
import { useTheme } from '@mui/material/styles'

function CloudIllustration() {
  const theme = useTheme()
  const { cloud } = theme.palette

  return (
    <Box
      component="svg"
      viewBox="0 0 400 260"
      sx={{ width: '100%', maxWidth: 420, height: 'auto', display: 'block' }}
      role="img"
      aria-label="파일이 떠 있는 구름 일러스트"
    >
      <ellipse cx="200" cy="190" rx="160" ry="22" fill={cloud.cardShadow} />
      <path
        d="M70 150c-22 0-40-16-40-38 0-20 15-36 35-38 6-22 26-38 50-38 20 0 37 11 45 28 5-3 11-5 18-5 20 0 36 16 36 36 0 2 0 4-1 6 16 3 28 17 28 34 0 20-17 36-38 36H70z"
        fill={theme.palette.background.paper}
        stroke={cloud.skySoft}
        strokeWidth="3"
      />
      <rect x="150" y="70" width="46" height="56" rx="8" fill={cloud.pink} />
      <rect x="205" y="55" width="46" height="72" rx="8" fill={cloud.mint} />
      <rect x="120" y="90" width="40" height="50" rx="8" fill={cloud.yellow} />
      <circle cx="262" cy="60" r="14" fill={cloud.lavender} />
    </Box>
  )
}

export default CloudIllustration
