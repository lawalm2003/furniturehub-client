import axios from 'axios';
import setAuthToken from './SetAuthToken';

const loadUser = async () => {
  if (localStorage.token) {
    setAuthToken(localStorage.token);
  }
  try {
    const response = await axios.get('http://localhost:5000/api/user/profile');
    console.log('User profile data:', response.data);
    return response.data;  // Return the user profile data if needed
  } catch (err) {
    console.error('Error loading user profile:', err);
    localStorage.removeItem('token');
    return null;  // Return null or an appropriate value in case of error
  }
};

export default loadUser;
