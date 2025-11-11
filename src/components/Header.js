import { Divider, IconButton, Toolbar, Typography } from '@mui/material'
import React from 'react'
import MenuIcon from '@mui/icons-material/Menu';
import NotificationsIcon from '@mui/icons-material/Notifications';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import Badge from '@mui/material/Badge';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import InboxIcon from '@mui/icons-material/MoveToInbox';
import MailIcon from '@mui/icons-material/Mail';



const Header = () => {
  const [open, setOpen] = React.useState(false);

  const toggleDrawer = (newOpen) => () => {
    setOpen(newOpen);
  };

  const DrawerList = (
    <Box sx={{ width: 250 }} role="presentation" onClick={toggleDrawer(false)}>
      <List>
        {['Inbox', 'Starred', 'Send email', 'Drafts'].map((text, index) => (
          <ListItem key={text} disablePadding>
            <ListItemButton>
              <ListItemIcon>
                {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
              </ListItemIcon>
              <ListItemText primary={text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Divider />
      <List>
        {['All mail', 'Trash', 'Spam'].map((text, index) => (
          <ListItem key={text} disablePadding>
            <ListItemButton>
              <ListItemIcon>
                {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
              </ListItemIcon>
              <ListItemText primary={text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );
  return (
<>
    <Toolbar>
        <IconButton color='inherit'>  {/* 'inherit' is a color type that changes based on background */}
            <MenuIcon onClick={toggleDrawer(true)} />
        </IconButton>

      
        <IconButton color='inherit'>
            <Badge badgeContent={4} color='error'>
                <NotificationsIcon />
            </Badge>
            
        </IconButton>
        <IconButton color='inherit'>
            <AccountCircleIcon />
        </IconButton>
    </Toolbar> 
    <Divider/>
    {/* 'Divider' is for horizontal line in MUI. 'sx' means style in MUI */}
    <Toolbar sx={{fontSize:20, justifyContent:'center'}}>Express your thoughts as blogs here in MUI blogs</Toolbar>

    <Drawer open={open} onClose={toggleDrawer(false)}>
            {DrawerList}
    </Drawer>
</>
)
}

export default Header
