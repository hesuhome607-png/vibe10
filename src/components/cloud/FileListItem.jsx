import Stack from '@mui/material/Stack'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import PictureAsPdfRoundedIcon from '@mui/icons-material/PictureAsPdfRounded'
import ImageRoundedIcon from '@mui/icons-material/ImageRounded'
import DescriptionRoundedIcon from '@mui/icons-material/DescriptionRounded'
import FolderZipRoundedIcon from '@mui/icons-material/FolderZipRounded'
import VideocamRoundedIcon from '@mui/icons-material/VideocamRounded'
import InsertDriveFileRoundedIcon from '@mui/icons-material/InsertDriveFileRounded'
import SharedAvatarGroup from './SharedAvatarGroup.jsx'

const fileTypeIcons = {
  pdf: PictureAsPdfRoundedIcon,
  image: ImageRoundedIcon,
  doc: DescriptionRoundedIcon,
  archive: FolderZipRoundedIcon,
  video: VideocamRoundedIcon,
}

function FileListItem({ file, users }) {
  const Icon = fileTypeIcons[file.type] ?? InsertDriveFileRoundedIcon
  const sharedUsers = users.filter((user) => file.sharedWith.includes(user.id))

  return (
    <Stack
      direction="row"
      alignItems="center"
      spacing={2}
      sx={{
        px: 2,
        py: 1.5,
        borderRadius: 3,
        '&:hover': { bgcolor: 'cloud.sky' },
      }}
    >
      <Box
        sx={{
          width: 40,
          height: 40,
          borderRadius: 2.5,
          bgcolor: 'cloud.sky',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        <Icon fontSize="small" sx={{ color: 'primary.main' }} />
      </Box>
      <Stack spacing={0.25} sx={{ minWidth: 0, flexGrow: 1 }}>
        <Typography variant="body1" fontWeight={600} noWrap>
          {file.name}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {file.sizeLabel} · {file.modifiedLabel}
        </Typography>
      </Stack>
      {sharedUsers.length > 0 && <SharedAvatarGroup users={sharedUsers} />}
    </Stack>
  )
}

export default FileListItem
