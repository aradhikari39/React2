import { useState } from 'react';
import {Link, useNavigate} from 'react-router-dom';
import {getAuth, createUserWithEmailAndPassword } from 'firebase/auth';




export default function CreateAccountPage()
{
    const [email, setEmail]=useState('');
    const[password, setPassword]= useState('');
    const[ConfirmPassword, setConfirmPassword]= useState('');
    const[error, setError]=useState('');

    const navigate= useNavigate();
    async function createAccount(){
        if(password!== ConfirmPassword){
            setError('Password and Confirm Password do not match!');
            return;
        }
        try{
            await createUserWithEmailAndPassword(getAuth(), email,password);
            navigate('/articles');

        }catch(e){
            setError(e.message);
        }
    }
    return(
        
        <>
        <h1>
            Create Account
        </h1>
        {error && <p>{error}</p>}
        <input 
            placeholder='Your email address'
            value={email}
            onChange={e => setEmail(e.target.value)} />
        <input 
            placeholder='Your Password'
            type='password'
            value={password}
            onChange={e => setPassword(e.target.value)} />
        <input 
            placeholder='Confirm Password'
            type='password'
            value={ConfirmPassword}
            onChange={e => setConfirmPassword(e.target.value)} />
        <button onClick={createAccount}> CreateAcco8ut</button>
        <Link to='/login'> Already have an account? Log In</Link>

        </>
    )
}