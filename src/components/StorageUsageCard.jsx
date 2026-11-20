import Card from '@mui/material/Card'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import LinearProgress from '@mui/material/LinearProgress'
import CloudRoundedIcon from '@mui/icons-material/CloudRounded'
import Box from '@mui/material/Box'

function StorageUsageCard({ usedGb, totalGb }) {
  const percent = Math.round((usedGb / totalGb) * 100)

  return (
    <Card elevation={0} sx={{ borderRadius: 4, p: 3, bgcolor: 'background.paper' }}>
      <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 2 }}>
        <Box
          sx={{
            width: 40,
            height: 40,
            borderRadius: 2.5,
            bgcolor: 'cloud.skySoft',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <CloudRoundedIcon sx={{ color: 'primary.main' }} />
        </Box>
        <Typography variant="subtitle1" fontWeight={700}>
          내 저장 공간
        </Typography>
      </Stack>
      <LinearProgress
        variant="determinate"
        value={percent}
        sx={{
          height: 10,
          borderRadius: 5,
          bgcolor: 'cloud.sky',
          '& .MuiLinearProgress-bar': { borderRadius: 5, bgcolor: 'primary.main' },
        }}
      />
      <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>
        {usedGb}GB 사용 중 · 전체 {totalGb}GB ({percent}%)
      </Typography>
    </Card>
  )
}

export default StorageUsageCard
