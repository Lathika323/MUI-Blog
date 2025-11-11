import { TextFields } from '@mui/icons-material'
import { Box, Button, Container, TextField, Typography } from '@mui/material'
import React from 'react'

const FormMUI = () => {
  return (
    <div>
      <Container>
        <Typography variant='h5'>Contact Form</Typography> <br />
        <Box sx={{display:'flex',flexDirection:'column',maxWidth:500, gap:1}}>
            <TextField label='Name' variant='outlined' />
            <TextField label='Email' variant='outlined' />
            <TextField label='Message' multiline rows={4} variant='outlined' /> <br />
        </Box>
        <Button variant='contained' color='error'>Send</Button>
      </Container>
    </div>
  )
}
export default FormMUI 


