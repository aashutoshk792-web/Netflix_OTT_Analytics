import { combineReducers } from "@reduxjs/toolkit";

const appReducer = (
    state = {},
) => {
    return state;
};

const rootReducer = combineReducers({
    app: appReducer,
});

export default rootReducer;