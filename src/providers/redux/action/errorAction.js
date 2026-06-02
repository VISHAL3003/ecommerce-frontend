import { ERROR_RESET } from "../actionType/errorActionType";

export const errorReset = () => async (dispatch) => {
  dispatch({ type: ERROR_RESET });
};
