import Stack from '@mui/material/Stack'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import UploadRoundedIcon from '@mui/icons-material/UploadRounded'
import CreateNewFolderRoundedIcon from '@mui/icons-material/CreateNewFolderRounded'
import CloudIllustration from './CloudIllustration.jsx'

function CloudHero() {
  return (
    <Stack
      direction={{ xs: 'column', md: 'row' }}
      alignItems="center"
      spacing={4}
      sx={{
        borderRadius: 6,
        p: { xs: 3, md: 5 },
        bgcolor: 'cloud.skySoft',
      }}
    >
      <Stack spacing={2} sx={{ flex: 1 }}>
        <Typography variant="h1" sx={{ fontSize: { xs: '2rem', md: '2.75rem' } }}>
          내 파일을 구름 위에, 가볍게 보관하세요
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 480 }}>
          로그인 없이 바로 둘러볼 수 있는 클라우드 스토리지예요. 폴더별로 색을 정리하고,
          팀원과 파일을 가볍게 공유해 보세요.
        </Typography>
        <Stack direction="row" spacing={1.5} sx={{ pt: 1 }}>
          <Button variant="contained" size="large" startIcon={<UploadRoundedIcon />} sx={{ borderRadius: 3 }}>
            파일 업로드
          </Button>
          <Button
            variant="outlined"
            size="large"
            startIcon={<CreateNewFolderRoundedIcon />}
            sx={{ borderRadius: 3, bgcolor: 'background.paper' }}
          >
            새 폴더
          </Button>
        </Stack>
      </Stack>
      <Box sx={{ flex: 1, display: 'flex', justifyContent: 'center', width: '100%' }}>
        <CloudIllustration />
      </Box>
    </Stack>
  )
}

export default CloudHero
