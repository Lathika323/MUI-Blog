import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import { Button, Container, Form } from 'react-bootstrap';


const FormBootstrap = () => {
  return (
    <Container>
        <h3>Contact Form</h3>
        <Form style={{maxWidth:'500px'}}>
            <Form.Group className='mb-3'>
                <Form.Label>Name</Form.Label>
                <Form.Control type='text' placeholder='Enter your Name'></Form.Control>
            </Form.Group>
            <Form.Group className='mb-3'>
                <Form.Label>Phone</Form.Label>
                <Form.Control type='number' placeholder='Enter your Phone'></Form.Control>
            </Form.Group>
            <Form.Group className='mb-3'>
                <Form.Label>Address</Form.Label>
                <Form.Control type='textarea' placeholder='Enter your Address'></Form.Control>
            </Form.Group>

            <Button type='submit' variant='primary'>Send</Button>

        </Form>
    </Container>
  )
}

export default FormBootstrap
