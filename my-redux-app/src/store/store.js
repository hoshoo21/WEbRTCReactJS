import {configureStore} from '@reduxjs/toolkit';
import mapReducer from '../Page/mapSlice';

const store = configureStore({
    reducer:{
        map:mapReducer
    }
});

export default store;