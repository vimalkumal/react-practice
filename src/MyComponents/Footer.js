import React from 'react'
import './footer.css'

export const Footer = () => {
  let footerStyle = {
    position: "absolute",
    top:"100vh",
    width:"100%"
  }
  return (
    <footer className='bg-dark text-light footer-tag'>
        <p className='text-center'>
          Copyright &copy; My todolist
        </p>
    </footer>
  )
}

// export default Footer
