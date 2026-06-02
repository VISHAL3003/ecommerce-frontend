import { LOGIN_SUCCESS } from "../actionType";

const initialState = {
  login: null,
  error: null,
  loading: false,
  success: false,
};

const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case LOGIN_SUCCESS:
      return {
        ...state,
        login: action.payload,
        success: action.payload.success,
        error: null,
        loading: false,
      };
    default:
      return state;
  }
};

export default authReducer;