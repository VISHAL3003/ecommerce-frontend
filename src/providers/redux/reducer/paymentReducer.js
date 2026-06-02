import {
  PAYMENT_ACTION_SUCCESS,
  PAYMENT_VALIDATE_SUCCESS,
} from "../actionType/paymentActionType";

const initialState = {
  paymentData: null,
  validatePayment: null,
  error: null,
  loading: false,
  success: false,
};

const paymentReducer = (state = initialState, action) => {
  switch (action.type) {
    case PAYMENT_ACTION_SUCCESS:
      return {
        ...state,
        paymentData: action.payload,
        success: action.payload.success,
        error: null,
        loading: false,
      };
    case PAYMENT_VALIDATE_SUCCESS:
      return {
        ...state,
        validatePayment: action.payload,
        success: action.payload.success,
        error: null,
        loading: false,
      };
    default:
      return state;
  }
};
export default paymentReducer;
