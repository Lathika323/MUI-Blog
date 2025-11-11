import { Button, Card, CardActions, CardContent, Typography } from '@mui/material'
import React from 'react'




const Post = () => {
  return (
    <>
    
    <Card sx={{
        backgroundImage:'url(https://static.vecteezy.com/system/resources/thumbnails/053/875/391/small/bright-pink-bokeh-background-creates-a-vibrant-atmosphere-for-creative-projects-and-design-elements-photo.jpeg)',
        color:'white',
        backgroundPosition:'center',
        backgroundSize:'cover',
        padding:2
    
    }}>
        <CardContent>
            <Typography variant='h4' color='#222' fontWeight='bold' >Title of the blog post</Typography> <br />
            <Typography color='inherit'>Description of the particular blog pos of the particular blog.Janna Bishop and Shira McDermott started Flourist in 2013 to celebrate grain and beans in their purest form. They sell fresh flour free of chemicals through a beautiful Shopify store. This is the ecommerce brand’s blog.</Typography>
        </CardContent>
        <CardActions>
            <Button variant='contained' color='primary'>Read More</Button>
        </CardActions>
    </Card>

    </>
  )
}

export default Post
