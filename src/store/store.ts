// import { composeWithDevTools } from "@redux-devtools/extension/lib/types/logOnly";
import { composeWithDevTools } from '@redux-devtools/extension';
import { applyMiddleware,  createStore } from "redux";
import { thunk } from "redux-thunk";
import reducers from "./reducers";

const store =  createStore(reducers, {},composeWithDevTools(applyMiddleware(thunk,)))

export default store

export type StoreRoot = ReturnType<typeof store.getState>
export type AppDisptach = typeof store.dispatch