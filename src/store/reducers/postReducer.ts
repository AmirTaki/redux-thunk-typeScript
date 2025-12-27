import type { IPost } from "../../models/postModel"
import type { TAction } from "../actions/action-types"
import { ActionType } from "../actions"
export interface IPostState {
    loading: boolean, 
    error : null | string, 
    data: Array<IPost> | null
}

const initialState: IPostState = {
    loading: false, 
    error: null, 
    data: null
}

const postReducer = (state = initialState, action: TAction):IPostState => {
    switch(action.type){
        case ActionType.GET_POST_REQUEST: 
            return {...state, loading: true, error: null, data: null}
        
        case ActionType.GET_POST_SUCCESS: 
            return {...state, loading: false, error: null, data: action.payload}
        
        case ActionType.GET_POST_FAIL: 
            return {...state, loading: false, error: action.payload, data: null}

        default : 
            return state
    }
}

export default postReducer