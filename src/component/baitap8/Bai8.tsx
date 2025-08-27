import React, { useReducer } from "react";
type Action =
    | { type: "ADD_TODO"; payload: string }
    | { type: "REMOVE_TODO"; payload: number }
    | { type: "SET_TODOS"; payload: string[] }
    | { type: "SET_TASK"; payload: string };
interface State {
    todos: string[];
    task: string;
}
const reducer = (state: State, action: Action): State => {
    switch (action.type) {
        case "ADD_TODO":
            if (!action.payload.trim()) return state;
            return { ...state, todos: [...state.todos, action.payload], task: "" };
        case "REMOVE_TODO":
            return {
                ...state,
                todos: state.todos.filter((_, i) => i !== action.payload),
            };
        case "SET_TODOS":
            return { ...state, todos: action.payload };
        case "SET_TASK":
            return { ...state, task: action.payload };
        default:
            return state;
    }
};

const TodoApp: React.FC = () => {
    const [state, dispatch] = useReducer(reducer, { todos: [], task: "" });
    React.useEffect(() => {
        try {
            const raw = localStorage.getItem("todos");
            if (!raw) return;
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed) && parsed.every((x) => typeof x === "string")) {
                dispatch({ type: "SET_TODOS", payload: parsed });
            }
        } catch (err) {
            console.warn("Không thể parse todos từ localStorage", err);
        }
    }, []);

    React.useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(state.todos));
    }, [state.todos]);
    const handleAdd = (): void => {
        if (!state.task.trim()) return;
        dispatch({ type: "ADD_TODO", payload: state.task });
    };
    const handleDelete = (idx: number): void => {
        const ok = window.confirm("Bạn có chắc chắn muốn xóa công việc này?");
        if (ok) {
            dispatch({ type: "REMOVE_TODO", payload: idx });
        }
    };

    return (
        <div style={{ width: 400, margin: "50px auto", fontFamily: "Arial" }}>
            <input
                type="text"
                placeholder="Nhập tên công việc"
                value={state.task}
                onChange={(e) =>
                    dispatch({ type: "SET_TASK", payload: e.target.value })
                }
                onKeyDown={(e) => {
                    if (e.key === "Enter") handleAdd();
                }}
                style={{
                    width: "100%",
                    padding: "10px",
                    marginBottom: "10px",
                    borderRadius: "5px",
                    border: "1px solid #ccc",
                }}
            />

            {state.todos.map((todo, idx) => (
                <div
                    key={idx}
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        border: "1px solid #ccc",
                        padding: "10px",
                        borderRadius: "5px",
                        marginBottom: "6px",
                    }}
                >
                    <span>{todo}</span>
                    <button
                        onClick={() => handleDelete(idx)}
                        style={{
                            background: "red",
                            color: "white",
                            border: "none",
                            padding: "6px 12px",
                            borderRadius: "6px",
                            cursor: "pointer",
                        }}
                    >
                        Xóa
                    </button>
                </div>
            ))}
        </div>
    );
};

export default TodoApp;
