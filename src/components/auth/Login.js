import axios from 'axios'
import React, {useEffect, useState} from 'react'
import { Link, useNavigate } from 'react-router-dom'
import setAuthToken from '../../utils/SetAuthToken'
import FormError from '../layout/FormError'
import SuccessAlert from '../layout/SuccessAlert'

function Login() {
    const [token, setToken] = useState(null)
    const [loading, setLoading] = useState(true)

    const[errorMessage, setErrorMessage] = useState('')
    const [successMessage, setSuccessMessage] = useState('');
    const navigate = useNavigate()

    const [user, setUser] = useState({
        email: '',
        password: '',
    })

    const {email, password} = user

    const onChange = (e) => {
        setUser({
            ...user,
             [e.target.name]: e.target.value
        })
    }

    const loginUser = async formData => {
        const config = {
            headers: {
                'Content-Type': 'application/json' 
            }
        }
        try {
            const response = await axios.post('http://localhost:5000/api/user/login', formData, config)

            const token = response.data.token;

            // Store the token in localStorage
            localStorage.setItem('token', token);
            setAuthToken(token);
            setToken(token); // Set the token in state
            setLoading(false); 

            setSuccessMessage('Login successfull')
            console.log('User registered and token stored:', token);
            await loadUser()
        } catch (err) {
            localStorage.removeItem('token')
            setToken(null)
            setLoading(false); // Stop loading
            console.error('Error registering user:', err.response.data);
            setErrorMessage(err.response.data.msg || 'Registration failed.');
        }
    }

    const loadUser = async () => {
        if (localStorage.token) {
            setAuthToken(localStorage.token)
        }
        try {
            const response = await axios.get('http://localhost:5000/api/user/profile')
            navigate('/')
            console.log('User profile data:', response.data);
        } catch (err) {
            console.error('Error loading user profile:', err);
            localStorage.removeItem('token')
        }
    }

    const onSubmit = e => {
        e.preventDefault()

        if (email === '' || password === '') {
            setErrorMessage('All fields are required.')
            return;
        }

        setErrorMessage('')

        const formData = { email, password}
        loginUser(formData)


        console.log('Login Submit');
        
    }

    // Clear error message after 5 seconds
    useEffect(() => {
        if (errorMessage) {
            const timer = setTimeout(() => {
                setErrorMessage('');
            }, 3000);

            // Cleanup the timeout when the component unmounts or if errorMessage changes
            return () => clearTimeout(timer);
        }

        if (successMessage) {
            const timer = setTimeout(() => {
                setSuccessMessage('');
            }, 3000);

            // Cleanup the timeout when the component unmounts or if errorMessage changes
            return () => clearTimeout(timer);
        }
    }, [errorMessage,successMessage, navigate]);

  return (
    <div className='d-flex justify-content-center align-content-center  bg-white p-4'>
        <div className="form_container bg-white p-5">
            <h1>Login</h1>
            <p>Enter login details to get access</p>

            {/* Display the error message if it exists */}
            {errorMessage && (
                <FormError msg={errorMessage}/>
            )}

            {successMessage && (
                <SuccessAlert msg={successMessage}/>
            )}

            <form onSubmit={onSubmit}>
                <div className='form_input'>
                    <label htmlFor="email">Email Address</label>
                    <input type="email" name='email' value={email} onChange={onChange} placeholder='Enter email address' />
                </div>

                <div className='form_input'>
                    <label htmlFor="password">Password</label>
                    <input type="password" name='password' value={password} onChange={onChange} placeholder='Enter password' />
                </div>
                
                <div className="submit row d-flex mt-5">
                    <div className="col-md-8">
                        <p>Don't have an account? <Link to={'/register'} className='link'>Register</Link> here</p>
                    </div>
                    <div className="col-md-4">
                        <input type="submit" value="Login"/>
                    </div>
                </div>
            </form>
        </div>
    </div>
  )
}

export default Login
