//this is socket hook  file , which is executed when any changes are made in the session and it will update the session in real time. It will also handle the socket connection and disconnection.
//all socket connection and disconnection related code will be written in this file. It will also handle the socket events related to session like session created, session updated, session deleted etc.
//so that data dont get lose when we refresh the page or when we open the application in multiple tabs. It will also handle the socket events related to session like session created, session updated, session deleted etc. so that data dont get lose when we refresh the page or when we open the application in multiple tabs.
//we will use this hook in the session component to listen to the socket events related to session and update the session in real time.


import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { socketUpdateSession } from '../features/sessions/sessionSlice';
import { useNavigate } from 'react-router-dom';
import io from 'socket.io-client';

const BACKEND_URL = import.meta.env.VITE_API_URL.replace('/api', ''); 

const useSocket = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const socketRef = useRef(null);

  useEffect(() => {
    if (user && user._id) {
      
      const socket = io(BACKEND_URL, {
        query: { userId: user._id },
        transports: ['websocket'],
      });
      socketRef.current = socket;

      socket.on('connect', () => {
        console.log('Socket.io connected:', socket.id);
      });

      socket.on('disconnect', () => {
        console.log('Socket.io disconnected.');
      });

      socket.on('sessionUpdate', (payload) => {
        console.log('Real-time Session Update:', payload.status);
        
        dispatch(socketUpdateSession(payload));
        if (payload.status === 'QUESTIONS_READY') {
            navigate(`/interview/${payload.sessionId}`);
        }
      });

     
      return () => {
        socket.disconnect();
      };
    }
  }, [user, dispatch, navigate]); 

  return socketRef.current;
};

export default useSocket;
