import {
  ADD_TO_CART_SUCCESS,
  LIST_CART_SUCCESS,
  
} from "../actionType/cartActionType";

const initialState = {
  cart: null,
  carts: null,
  error: null,
  loading: false,
  success: false,
};

const cartReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_TO_CART_SUCCESS:
      return {
        ...state,
        cart: action.payload,
        success: action.payload.success,
        error: null,
        loading: false,
      };
    case LIST_CART_SUCCESS:
      return {
        ...state,
        carts: action.payload,
        success: action.payload.success,
        error: null,
        loading: false,
      };
    default:
      return state;
  }
};
export default cartReducer;
