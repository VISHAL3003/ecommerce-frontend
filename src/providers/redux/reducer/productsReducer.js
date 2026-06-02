import {
  FETCH_PRODUCTS_SUCCESS,
  FETCH_PRODUCT_BY_ID_SUCCESS,
} from "../actionType/productsActionType";

const initialState = {
  products: null,
  product: null,
  error: null,
  loading: false,
  success: false,
};

const productsReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_PRODUCTS_SUCCESS:
      return {
        ...state,
        products: action.payload,
        success: action.payload.success,
        error: null,
        loading: false,
      };
    case FETCH_PRODUCT_BY_ID_SUCCESS:
      return {
        ...state,
        product: action.payload,
        success: action.payload.success,
        error: null,
        loading: false,
      };
    default:
      return state;
  }
};
export default productsReducer;
