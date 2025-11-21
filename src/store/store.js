import { configureStore } from "@reduxjs/toolkit";
import formReducer from '../features/forms'

export const store = configureStore({
    reducer: {
        forms: formReducer,
    }
});