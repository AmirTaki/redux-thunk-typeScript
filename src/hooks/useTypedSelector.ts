import { useSelector as _useSelector, TypedUseSelectorHook } from "react-redux";
import type { StoreRoot } from "../store";

export const useSelector: TypedUseSelectorHook<StoreRoot> = _useSelector