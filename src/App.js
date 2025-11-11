// import { Button } from '@mui/material';
// import SendIcon from '@mui/icons-material/Send';
// import DeleteIcon from '@mui/icons-material/Delete';
import './App.css';

import { Container } from "@mui/material";
import Header from "./components/Header";
import Post from './components/Post';
import FormBootstrap from './components/FormBootstrap';
import FormMUI from './components/FormMUI';


function App() {
  return (
    // <div className="App">
    //   <header className="App-header">
    //     <h1>MUI BLOG</h1>
    //     <Button variant='contained' color='secondary' size='large' startIcon={<SendIcon />}>Click me</Button> <br />
    //     <Button variant='contained' color='info' size='large' endIcon={<DeleteIcon />}>Click me</Button>
    //   </header>
    // </div>
    

    //This "Container" tag is for left & right margin space
    <Container>      
      <Header />
      <Post /> <br /> <br /> <hr />
      <FormBootstrap /> <br /> <br /> <hr />
      <FormMUI />
    </Container>
    // <div>                           
    //   <Header />
    //    <Post />
    // </div>

    // <>         [We can use <div> </div> or <> </>]                  
    //   <Header />
    //    <Post />
    // </>
    
  
  );
}

export default App;
