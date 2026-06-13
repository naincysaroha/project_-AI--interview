//this file is for configuring the redux store and adding the reducers for authentication and session management
//redus is for sllicing the state and managing the state of the application



import {configureStore} from '@reduxjs/toolkit';//for configuring the store
import authReducer from '../features/auth/authSlice';//for authentication state management
import sessionReducer from '../features/sessions/sessionSlice';//for session state management


//configstore is a function that takes an object as an argument and returns a store object. 
// The object passed to configureStore has two properties: reducer and devTools. 
// The reducer property is an object that contains the reducers for the application. The devTools property is a boolean that enables the Redux DevTools 
// extension in the browser.
const store=configureStore({
    reducer: {
        auth: authReducer,
        sessions: sessionReducer,
    },
    devTools:true,//devtools is a boolean that enables the Redux DevTools extension in the browser. It is set to true in development mode and false in production mode.
});//devtools helps in debugging the application by allowing the developer to inspect the state of the application at any point in time. It also allows the developer to time travel through the state of the application and see how the state changes over time.

export default store