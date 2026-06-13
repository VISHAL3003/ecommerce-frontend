import {
  SIGNUP_FAILURE,
  ERROR_RESET,
  LOGIN_FAILURE,
  ADD_ADDRESS_FAILURE,
  FETCH_PRODUCTS_FAILURE,
  ADD_TO_CART_FAILURE,
  LIST_CART_FAILURE,
} from "../actionType";

const initialState = {
  error: null,
  loading: false,
};

const errorReducer = (state = initialState, action) => {
  switch (action.type) {
    case SIGNUP_FAILURE:
    case LOGIN_FAILURE:
    case ADD_ADDRESS_FAILURE:
    case FETCH_PRODUCTS_FAILURE:
    case ADD_TO_CART_FAILURE:
    case LIST_CART_FAILURE:
      return {
        ...state,
        error: action.payload,
        loading: false,
      };
    case ERROR_RESET:
      return {
        ...state,
        error: null,
      };
    default:
      return state;
  }
};

export default errorReducer;
