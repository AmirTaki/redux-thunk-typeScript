import axios from "axios";
import type { Dispatch } from "redux";
import type { TAction } from "../action-types";
import { ActionType } from "..";
import type { IPost } from "../../../models/postModel";

const getPosts = () => async (dispatch: Dispatch<TAction>) => {
    try{

        dispatch({type : ActionType.GET_POST_REQUEST})

        const {data} =  await axios.get<Array<IPost>>('https://sonplaceholder.typicode.com/posts')

        dispatch({type: ActionType.GET_POST_SUCCESS, payload: data})

    }
    catch(error: any){
        dispatch({type : ActionType.GET_POST_REQUEST, payload: error})
    }
}

export default getPosts