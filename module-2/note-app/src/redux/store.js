import { createStore } from "redux";
import noteReducer from "./reducers";

const STORAGE_KEY = "notes_app_state";

const loadState = () => {
  try {
    const serialized = localStorage.getItem(STORAGE_KEY);
    if (!serialized) return undefined;
    return JSON.parse(serialized);
  } catch {
    return undefined;
  }
};

const saveState = (state) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Игнорируем ошибки записи (например, при переполнении или в режиме инкогнито)
  }
};

const store = createStore(noteReducer, loadState());

store.subscribe(() => {
  saveState(store.getState());
});

export default store;
