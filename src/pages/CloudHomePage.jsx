import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
import CloudAppBar from '../components/cloud/CloudAppBar.jsx'
import CloudHero from '../components/cloud/CloudHero.jsx'
import StorageUsageCard from '../components/cloud/StorageUsageCard.jsx'
import FolderCard from '../components/cloud/FolderCard.jsx'
import FileListItem from '../components/cloud/FileListItem.jsx'
import { storageUsage, folders, recentFiles, sharedUsers } from '../data/cloudData.js'

function CloudHomePage() {
  return (
    <Box sx={{ minHeight: '100svh', bgcolor: 'background.default' }}>
      <CloudAppBar />
      <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
        <Stack spacing={5}>
          <CloudHero />

          <Box>
            <StorageUsageCard usedGb={storageUsage.usedGb} totalGb={storageUsage.totalGb} />
          </Box>

          <Box>
            <Typography variant="h2" sx={{ fontSize: '1.4rem', mb: 2 }}>
              내 폴더
            </Typography>
            <Grid container spacing={2}>
              {folders.map((folder) => (
                <Grid key={folder.id} size={{ xs: 12, sm: 6, md: 4 }}>
                  <FolderCard folder={folder} />
                </Grid>
              ))}
            </Grid>
          </Box>

          <Box>
            <Typography variant="h2" sx={{ fontSize: '1.4rem', mb: 2 }}>
              최근 파일
            </Typography>
            <Stack
              spacing={0.5}
              sx={{ bgcolor: 'background.paper', borderRadius: 4, p: 1.5 }}
            >
              {recentFiles.map((file) => (
                <FileListItem key={file.id} file={file} users={sharedUsers} />
              ))}
            </Stack>
          </Box>
        </Stack>
      </Container>
    </Box>
  )
}

export default CloudHomePage
