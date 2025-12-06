import React from 'react'


function Register() {
  return (
    <>
      <h1 style={{ color: "red", backgroundColor: 'cyan' }}>Register form</h1>
      <form action="">
        <input type="text" className='form-control mt-3' placeholder='Username' />
        <input type="text" className='form-control mt-3' placeholder='Email' />
        <input type="text" className='form-control mt-3' placeholder='Password' />
        <button className='btn btn-success mt-3'>Register</button>
      </form>

    </>
  )
}

export default Register