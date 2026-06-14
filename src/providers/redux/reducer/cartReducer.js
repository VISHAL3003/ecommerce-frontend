import {
  ADD_TO_CART_SUCCESS,
  ADD_TO_CART_FAILURE,
  LIST_CART_SUCCESS,
  LIST_CART_FAILURE,
  UPDATE_CART_SUCCESS,
  UPDATE_CART_FAILURE,
  REMOVE_FROM_CART_SUCCESS,
  REMOVE_FROM_CART_FAILURE,
} from "../actionType/cartActionType";
import {
  LOADING_START,
  LOADING_END,
} from "../actionType/loadingActionType";

const initialState = {
  cart: null,
  carts: null,
  error: null,
  loading: false,
  success: false,
};

const cartReducer = (state = initialState, action) => {
  switch (action.type) {
    case LOADING_START:
      return {
        ...state,
        loading: true,
      };
    case LOADING_END:
      return {
        ...state,
        loading: false,
      };
    case ADD_TO_CART_SUCCESS:
      return {
        ...state,
        cart: action.payload,
        success: action.payload.success,
        error: null,
        loading: false,
      };
    case ADD_TO_CART_FAILURE:
      return {
        ...state,
        error: action.payload,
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
    case LIST_CART_FAILURE:
      return {
        ...state,
        error: action.payload,
        loading: false,
      };
    case UPDATE_CART_SUCCESS:
      return {
        ...state,
        cart: action.payload.updatedData,
        success: action.payload.success,
        error: null,
        loading: false,
      };
    case UPDATE_CART_FAILURE:
      return {
        ...state,
        error: action.payload,
        loading: false,
      };
    case REMOVE_FROM_CART_SUCCESS:
      return {
        ...state,
        cart: null,
        success: action.payload.success,
        error: null,
        loading: false,
      };
    case REMOVE_FROM_CART_FAILURE:
      return {
        ...state,
        error: action.payload,
        loading: false,
      };
    default:
      return state;
  }
};
export default cartReducer;
