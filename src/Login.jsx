import React from 'react';
import { useState } from 'react';   

import { useNavigate } from "react-router-dom";

 
function Login() {

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState(''); 
    const [wrongCredentials, setWrongCredentials] = useState(false); 
   // const [isLoggedIn, setIsLoggedIn] = React.useState(false);   
    const navigate = useNavigate();   

const handleSubmit = (event) => {
    event.preventDefault();
    // Handle login logic here
    if(username === '' || password === '') {
        alert('Please fill in all fields');
        return;
    }
    if(username === 'user' && password === 'password') {
      //  alert('Login successful');
      //setIsLoggedIn(true);
        event.preventDefault(); // prevent page reload

    // you can do validation/API call here

    navigate("/success");
    } else {
        setWrongCredentials(true);
    }
}   

  return (
    <div>   
        <h2>Login Page</h2>
        <form onSubmit={handleSubmit}>
        {wrongCredentials && <p style={{color: 'red'}}>Invalid username or password</p>}
            <div>
                <label htmlFor="username">Username:</label>     
                <input type="text" id="username" name="username" value={username} onChange={(e) => setUsername(e.target.value)} required />
            </div>
            <div>
                <label htmlFor="password">Password:</label>
                <input type="password" id="password" name="password" value={password} onChange={(e) => setPassword(e.target.value)} required/>
            </div>
            <button type="submit">Submit</button>

            {/* {username === 'user' && password === 'password' && <SuccessPage />} */}
           {/* {isLoggedIn && <h2>Welcome, {username}!</h2>} */}
        </form>
    </div>
  );
}
export default Login;