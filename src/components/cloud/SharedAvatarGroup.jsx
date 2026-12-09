import AvatarGroup from '@mui/material/AvatarGroup'
import Avatar from '@mui/material/Avatar'
import { useTheme } from '@mui/material/styles'

function SharedAvatarGroup({ users }) {
  const theme = useTheme()

  return (
    <AvatarGroup max={4} sx={{ '& .MuiAvatar-root': { width: 28, height: 28, fontSize: 13 } }}>
      {users.map((user) => (
        <Avatar
          key={user.id}
          alt={user.name}
          sx={{
            bgcolor: theme.palette.cloud[user.color],
            color: 'text.primary',
            fontWeight: 700,
          }}
        >
          {user.initial}
        </Avatar>
      ))}
    </AvatarGroup>
  )
}

export default SharedAvatarGroup
