import React, {useState} from 'react'
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { addUser } from '../utils/userSlice';
import { useNavigate } from 'react-router-dom';
import { BASE_URL } from '../utils/constants';

const Login = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [isLoginForm, setIsLoginForm] = useState(true);
    const [emailId, setEmailId] = useState("");
    const [password, setPassword] = useState("");
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [photoUrl, setPhotoUrl] = useState("");
    const [gender, setGender] = useState("");
    const [skills, setSkills] = useState([]);
    const [age, setAge] = useState('');
    const [error, setError] = useState("");

    const handleLogin = async () => {
        try {
            const response = await axios.post(BASE_URL + "/login", 
            { emailId, password }, 
            {withCredentials: true});

            dispatch(addUser(response.data));
            navigate("/")
        }   catch (err) {
            setError(err.response?.data || "Something went wrong");
            console.error('Login failed:', err);
        }
    }

    const handleSignUp = async () => {
        try {
            const response = await axios.post(BASE_URL + "/signup", 
            { emailId, password, firstName, lastName, photoUrl, gender, skills, age }, 
            {withCredentials: true});

            dispatch(addUser(response.data.data));
            navigate("/profile")
        }   catch (err) {
            setError(err.response?.data || "Something went wrong");
            console.error('SignUp failed:', err);
        }
    }

  return (
    <div className=" flex justify-center my-10 card w-96 mx-auto lg:card-side bg-base-200 shadow-sm ">
    
    <div className="card-body w-[100%]">
        <h2 className="text-center pb-2 text-2xl">{isLoginForm ? 'Login' : 'SignUp'}</h2>
        <div className='my-2'>
            <label className="input validator">
            <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <g
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2.5"
                fill="none"
                stroke="currentColor"
                >
                <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                </g>
            </svg>
            <input type="email" placeholder="mail@site.com" 
            value={emailId} 
            onChange={(e) => setEmailId(e.target.value)}
             required />
            </label>
        </div>

        <div className='my-2'>
            <input type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)}
            className="input validator" 
            required 
            placeholder="Password" />
        </div>

       {!isLoginForm && (
        <>
            <div className="my-2">
            <input type="text" placeholder="First Name" className="input w-full"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
            />
            </div>

            <div className="my-2">
            <input type="text" placeholder="Last Name" className="input w-full"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
            />
            </div>

            <div className="my-2">
            <input type="text" placeholder="Photo Url" className="input w-full"
                value={photoUrl}
                onChange={(e) => setPhotoUrl(e.target.value)}
            />
            </div>

            <div className="my-2">
            <input type="text" placeholder="Gender" className="input w-full"
                value={gender}
                onChange={(e) => setGender(e.target.value)}
            />
            </div>

            <div className="my-2">
            <input type="text" placeholder="Skills" className="input w-full"
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
            />
            </div>

            <div className="my-2">
                <input type="number" placeholder="Age" className="input w-full"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                />
            </div>
        </>
       )}

        <p className="text-red-600 text-sm">{error}</p>

        <div className="card-actions justify-center">
        <button className="btn btn-primary"
        onClick={isLoginForm ? handleLogin : handleSignUp}
        >{isLoginForm ? "Login" : "SignUp"}</button>
        </div>

        <p className='my-2 text-white cursor-pointer hover:underline'
        onClick={() => setIsLoginForm(!isLoginForm)}
        >
        {isLoginForm ? "New User ? SignUp here" : "Existing User? Login here"}</p>
    </div>

    </div>
  )
}

export default Login
