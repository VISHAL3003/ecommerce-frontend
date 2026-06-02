import { SIGNUP_SUCCESS } from "../actionType";

const initialState = {
  user: null,
  error: null,
  loading: false,
  success: false,
};

const userReducer = (state = initialState, action) => {
  switch (action.type) {
    case SIGNUP_SUCCESS:
      return {
        ...state,
        user: action.payload,
        success: action.payload.success,
        error: null,
        loading: false,
      };
    default:
      return state;
  }
};

export default userReducer;
