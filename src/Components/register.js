import React from 'react'
import Head from './Head'

export default function Register() {
    return (
        <div>
            <Head />
            <div className='login_page_section'>
                <h1 className='login_heading'>Register</h1>
                <form>
                    <h2 className='login_accounts_heading'>Sign up your Account</h2>
                    <div>
                        <label htmlFor='name'>Name</label><br />
                        <input type='text' id="name" /><br />
                    </div>
                    <div className='pass'>
                        <label htmlFor='password'>Password</label><br />
                        <input type='password' id="password" /><br />
                    </div>
                    <div className='pass'>
                        <label htmlFor='password'>Confirm Password</label><br />
                        <input type='password' id="password" /><br />
                    </div>
                    <div className='button_section'>
                        <button>Register</button>
                    </div>
                </form>
            </div>
        </div>
    )
}
