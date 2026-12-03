export const initialState = {
    todos: [],
    loading: false,
    error: null
};

export const todoReducer = (state, action) => {
    switch (action.type) {
        case "FETCH_START":
            return {
                ...state,
                loading: true,
                error: null
            };

        case "FETCH_SUCCESS":
            return {
                ...state,
                loading: false,
                todos: action.payload
            };

        case "FETCH_ERROR":
            return {
                ...state,
                loading: false,
                error: action.payload
            };

        case "ADD_TODO":
            return {
                ...state,
                todos: [action.payload, ...state.todos]
            };

        case "UPDATE_TODO":
            return {
                ...state,
                todos: state.todos.map((todo) =>
                    todo._id === action.payload._id ?
                    action.payload :
                    todo
                )
            };

        case "DELETE_TODO":
            return {
                ...state,
                todos: state.todos.filter(
                    (todo) => todo._id !== action.payload
                )
            };

        default:
            return state;
    }
};