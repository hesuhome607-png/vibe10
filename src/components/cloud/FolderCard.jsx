import Card from '@mui/material/Card'
import CardActionArea from '@mui/material/CardActionArea'
import Stack from '@mui/material/Stack'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import FolderRoundedIcon from '@mui/icons-material/FolderRounded'
import { useTheme } from '@mui/material/styles'

function FolderCard({ folder }) {
  const theme = useTheme()
  const accent = theme.palette.cloud[folder.color]

  return (
    <Card elevation={0} sx={{ borderRadius: 4, bgcolor: 'background.paper' }}>
      <CardActionArea sx={{ p: 2 }}>
        <Stack direction="row" spacing={2} alignItems="center">
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: 3,
              bgcolor: accent,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <FolderRoundedIcon sx={{ color: 'text.primary' }} />
          </Box>
          <Stack spacing={0.25} sx={{ minWidth: 0 }}>
            <Typography variant="subtitle1" fontWeight={700} noWrap>
              {folder.name}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {folder.fileCount}개 파일 · {folder.sizeLabel}
            </Typography>
          </Stack>
        </Stack>
      </CardActionArea>
    </Card>
  )
}

export default FolderCard
