import React from 'react'
import { Container, Navbar } from 'react-bootstrap'

function Header() {
  return (
    <div>
        <Navbar className='bg-warning'>
        <Container>
          <Navbar.Brand href="#home" className='text-light fw-bolder m-3'>
                <img src="https://cdn.dribbble.com/users/491923/screenshots/1815379/black-flip.gif" width="30" height="30" className='d-inline-block align-top' alt="" />{' '}
                Counter_Redux
          </Navbar.Brand>
        </Container>
      </Navbar>
    </div>
  )
}

export default Header