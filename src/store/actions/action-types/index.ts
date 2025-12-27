import type { ActionType } from ".."
import type { IPost } from "../../../models/postModel"

interface GetPostRequestAction {
    type: ActionType.GET_POST_REQUEST
}

interface GetPostSuccessActon {
    type: ActionType.GET_POST_SUCCESS,
    payload: Array<IPost>
}

interface GetPostFailAction {
    type: ActionType.GET_POST_FAIL,
    payload: string,
}

export type TAction = GetPostFailAction | GetPostSuccessActon | GetPostRequestAction