import React, { useState, useEffect } from 'react'
import { BASE_URL } from '../utils/constants'
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux';
import { removeRequests, addRequests } from '../utils/requestSlice';

const Requests = () => {
    const requests = useSelector((store) => store.requests);
    const dispatch = useDispatch();
    const [showToast, setShowToast] = useState(false);
    const [toastMessage, setToastMessage] = useState("");

    const reviewRequest = async (requestId, status) => {
        try {
            const res = await axios.post(BASE_URL + "/request/review/" + status + "/" + requestId,  {}, {withCredentials: true});
            dispatch(removeRequests(requestId));

            setToastMessage(`Request ${status} successfully.`);
            setShowToast(true);
            setTimeout(() => {
                setShowToast(false);
            }, 3000);
        } catch (err) {
            console.log(err);
        }
    }

    const fetchRequests = async () => {
        try {
            const res = await axios.get(BASE_URL + "/user/requests/received", {withCredentials: true});
            dispatch(addRequests(res.data.data));
        } catch (err) {
            console.log(err);
        }
    }

    useEffect(() => {
        fetchRequests();
    }, []);

    if (!requests) return;

    if(requests.length === 0) {
        return <h1 className="text-center mt-4">No Requests Found</h1>
    }

  return (
    <div className='text-center my-10'>
      <h1 className='text-bold text-2xl'>Request Received</h1>

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6'>
      {requests.map((request) => {
        const { firstName, lastName, photoUrl, age, gender} = request.fromUserId;

        return (
            <>
            <div key={request._id} className="card w-96 bg-base-200 shadow-sm mx-auto my-4">
              <div className="card-body items-center text-center">
                <div className="avatar">
                    <div className="w-24 rounded-full">
                        <img alt="Photo" src={photoUrl} />
                    </div>
                </div>
                <h2 className="card-title">{firstName} {lastName}</h2>
                {age && <p>Age: {age}</p>}
                {gender && <p>Gender: {gender}</p>}
              </div>

              <div className="card-actions items-center justify-center mb-4 gap-4">
                <button onClick={() => reviewRequest(request._id, "accepted")}
                 className="btn bg-green-500">Accept</button>
                <button onClick={() => reviewRequest(request._id, "rejected")}
                 className="btn bg-red-500 ">Reject</button>
              </div>

            </div>
            {showToast && (
                <div className="toast toast-top toast-center">
                    <div className="alert alert-success">
                        <span>{toastMessage}</span>
                    </div>
                </div>
            )}
            </>

            
        )
      })}
      </div>
    </div>
  )
}

export default Requests
