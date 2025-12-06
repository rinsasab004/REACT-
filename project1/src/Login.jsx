import React from 'react'

function Login() {
    return (
        <div>
            <h1>LoginForm</h1>
            <form action="">
                <input type="text" className='form-control mt-3' placeholder='Username' />
                <input type="text" className='form-control mt-3' placeholder='Password' />
                <button className='btn btn-success mt-3'>Login</button>
            </form>
        </div>

    )
}

export default Login