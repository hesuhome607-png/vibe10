import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import InputBase from '@mui/material/InputBase'
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'
import CloudRoundedIcon from '@mui/icons-material/CloudRounded'
import SearchRoundedIcon from '@mui/icons-material/SearchRounded'
import UploadRoundedIcon from '@mui/icons-material/UploadRounded'

function CloudAppBar() {
  return (
    <AppBar
      position="sticky"
      color="transparent"
      elevation={0}
      sx={{ bgcolor: 'background.default', backdropFilter: 'blur(6px)' }}
    >
      <Toolbar sx={{ gap: 2, py: 1.5 }}>
        <Stack direction="row" spacing={1} alignItems="center" sx={{ flexShrink: 0 }}>
          <CloudRoundedIcon sx={{ color: 'primary.main', fontSize: 28 }} />
          <Typography variant="h6" fontWeight={800} color="text.primary">
            포근클라우드
          </Typography>
        </Stack>

        <Box
          sx={{
            flexGrow: 1,
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            bgcolor: 'background.paper',
            borderRadius: 3,
            px: 2,
            py: 1,
            maxWidth: 480,
          }}
        >
          <SearchRoundedIcon sx={{ color: 'text.secondary' }} fontSize="small" />
          <InputBase placeholder="파일, 폴더 검색" fullWidth sx={{ fontSize: '0.95rem' }} />
        </Box>

        <Button
          variant="contained"
          startIcon={<UploadRoundedIcon />}
          sx={{ borderRadius: 3, px: 2.5, flexShrink: 0 }}
        >
          업로드
        </Button>
      </Toolbar>
    </AppBar>
  )
}

export default CloudAppBar
