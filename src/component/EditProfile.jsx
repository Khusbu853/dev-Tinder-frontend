import React, { useState } from 'react';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { addUser } from '../utils/userSlice';
import { BASE_URL } from '../utils/constants';
import UserCard from './UserCard';

const EditProfile = ({ user }) => {
  const dispatch = useDispatch();
  const [firstName, setFirstName] = useState(user?.firstName || "");
  const [lastName, setLastName] = useState(user?.lastName || "");
  const [photoUrl, setPhotoUrl] = useState(user?.photoUrl || "");
  const [gender, setGender] = useState(user?.gender || "");
  const [skills, setSkills] = useState(user?.skills || []);
  const [age, setAge] = useState(user?.age || '');
  const [showToast, setShowToast] = useState(false);
  const [error, setError] = useState("");


  const saveProfile = async () => {
    try {
        // Clear previous error
        setError("");
        const res = await axios.patch(BASE_URL + "/profile/edit", {
            firstName,
            lastName,
            photoUrl,
            gender,
            skills,
            age}, {withCredentials: true});

        dispatch(addUser(res.data));
        setShowToast(true);

        setTimeout(() => {
            setShowToast(false);
        }, 3000);
    } catch (err) {
        console.log(err)
        setError(err.response?.data || "Something went wrong");
    }
  }

  return (
    <>
    <div className="flex flex-col lg:flex-row justify-center items-start gap-6 my-10">
      
      <div className="card w-96 bg-base-200 shadow-sm">
        <div className="card-body w-full">
          <h2 className="text-center pb-2 text-2xl">Edit Profile</h2>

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

          {age !== 0 && (
            <div className="my-2">
              <input type="number" placeholder="Age" className="input w-full"
                value={age}
                onChange={(e) => setAge(e.target.value)}
              />
            </div>
          )}

          <p className="text-red-600 text-sm">{error}</p>

          <div className="card-actions justify-center">
            <button className="btn btn-primary"
            onClick={saveProfile}
            >Save Profile</button>
          </div>
        </div>
      </div>

      <UserCard user={{ firstName, lastName, photoUrl, gender, age }} />
    </div>

    {showToast && (
        <div className="toast toast-top toast-center">
            <div className="alert alert-success">
                <span>Profile updated successfully.</span>
            </div>
        </div>
    )}
    </>
  );
};

export default EditProfile;
