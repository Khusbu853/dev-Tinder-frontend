import React, { use, useEffect } from 'react'
import { BASE_URL } from '../utils/constants'
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux';
import { addConnections } from '../utils/connectionSlice';

const Connections = () => {
    const connections = useSelector((store) => store.connections);
    const dispatch = useDispatch();

    const fetchConnections = async () => {
        try {
            const res = await axios.get(BASE_URL + "/user/connections", {withCredentials: true});
            dispatch(addConnections(res.data.data));
        } catch (err) {
            console.log(err);
        }
    }

    useEffect(() => {
        fetchConnections();
    }, []);

    if (!connections) return;

    if(connections.length === 0) {
        return <h1>No Connections Found</h1>
    }

  return (
    <div className='text-center my-10'>
      <h1 className='text-bold text-2xl'>Connections</h1>

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6'>
      {connections.map((connection) => {
        const { firstName, lastName, photoUrl, age, gender} = connection;

        return (
            <div key={connection._id} className="card w-96 bg-base-200 shadow-sm mx-auto my-4">
              <div className="card-body items-center text-center">
                <div className="avatar">
                    <div className="w-24 rounded-full">
                        <img alt="Connection Photo" src={photoUrl} />
                    </div>
                </div>
                <h2 className="card-title">{firstName} {lastName}</h2>
                {age && <p>Age: {age}</p>}
                {gender && <p>Gender: {gender}</p>}
              </div>

            </div>
        )
      })}
      </div>
    </div>
  )
}

export default Connections
