import React from 'react'
import { removeUserfromFeed } from '../utils/feedSlice';
import { useDispatch } from 'react-redux';
import axios from 'axios';
import { BASE_URL } from '../utils/constants';

const UserCard = ({ user }) => {
    const { _id, firstName, lastName, photoUrl, gender, age } = user;
    const dispatch = useDispatch();

    const handleSendRequest = async (status, userId) => {
        try {
            const res = await axios.post(BASE_URL + "/request/send/" + status + "/" + userId,  {}, {withCredentials: true});
            dispatch(removeUserfromFeed(userId));
        } catch (err) {
            console.log(err);
        }
    }


  return (
    <div className="card bg-base-200 w-96 shadow-sm">
      <figure className="h-50 flex justify-center items-center "> 
        <img
          src={photoUrl || "https://placeimg.com/400/225/arch"}
          alt="photo"
          className="h-full object-contain"
        />
      </figure>

      <div className="card-body">
        <h2 className="card-title flex items-center gap-2">
          {firstName} {lastName}
          {gender && (
            <div className="badge badge-secondary">{gender}</div>
          )}
          {age && (
            <div className="badge bg-green-500 ">{age} yrs</div>
          )}
        </h2>

        

        <div className="card-actions justify-end mt-2">
          <button onClick={() => handleSendRequest("ignored", _id)}
           className="btn btn-primary">Ignore</button>
          <button onClick={() => handleSendRequest("interested", _id)}
           className="btn bg-pink-500 ">Send Request</button>
        </div>
      </div>
    </div>
  );
};

export default UserCard;


