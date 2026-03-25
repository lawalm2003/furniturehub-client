import React, { useState, useEffect } from 'react'
import '../../assets/styles/auth.css'
import { Link, useNavigate } from 'react-router-dom'
import FormError from '../layout/FormError'
import axios from 'axios'
import SuccessAlert from '../layout/SuccessAlert'
import setAuthToken from '../../utils/SetAuthToken'

function Register() {

    const [token, setToken] = useState(null)
    const [loading, setLoading] = useState(true)

    const [user, setUser] = useState({
        name: '',
        email: '',
        password: '',
        password2: '',
    })

    const[errorMessage, setErrorMessage] = useState('')
    const [successMessage, setSuccessMessage] = useState('');
    const navigate = useNavigate()

    const {name, email, password, password2} = user

    const onChange = (e) => {
        setUser({
            ...user,
             [e.target.name]: e.target.value
        })
    }

    const registerUser = async formData => {
        const config = {
            headers: {
                'Content-Type': 'application/json' 
            }
        }
        try {
            const response = await axios.post('http://localhost:5000/api/user/register', formData, config)

            const token = response.data.token;

            // Store the token in localStorage
            localStorage.setItem('token', token);
            setAuthToken(token);
            setToken(token); // Set the token in state
            setLoading(false); 

            setSuccessMessage('Registration successfull')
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

        if (name === '' || email === '' || password === '') {
            setErrorMessage('All fields are required.')
            return;
        }

        if (password !== password2) {
            setErrorMessage('Passwords do not match.');
            return;
        }

        setErrorMessage('')

        const formData = {name, email, password}
        registerUser(formData)


        console.log('Register Submit');
        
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
    <div className='d-flex justify-content-center align-content-center auth_background p-4'>
        
        <div className="form_container bg-white p-5">
            <h1>Sign Up</h1>
            <p>Create your account to get full access</p>

            {/* Display the error message if it exists */}
            {errorMessage && (
                <FormError msg={errorMessage}/>
            )}

            {successMessage && (
                <SuccessAlert msg={successMessage}/>
            )}

            <form onSubmit={onSubmit}>
                <div className='form_input'>
                    <label htmlFor="name">Full Name</label>
                    <input type="text" name='name' value={name} onChange={onChange} placeholder='Enter full name' />
                </div>
                
                <div className='form_input'>
                    <label htmlFor="email">Email Address</label>
                    <input type="email" name='email' value={email} onChange={onChange} placeholder='Enter email address' />
                </div>

                <div className='form_input'>
                    <label htmlFor="password">Password</label>
                    <input type="password" name='password' value={password} onChange={onChange} placeholder='Enter password' />
                </div>

                <div className='form_input'>
                    <label htmlFor="password2">Confirm Password</label>
                    <input type="password" name='password2' value={password2} onChange={onChange} placeholder='Confirm password' />
                </div>
                
                <div className="submit row d-flex mt-5">
                    <div className="col-md-8">
                        <p>Already have an account? <Link to={'/login'} className='link'>Login</Link> here</p>
                    </div>
                    <div className="col-md-4">
                        <input type="submit" value="Sign Up"/>
                    </div>
                </div>
            </form>
        </div>
    </div>
  )
}

export default Register
