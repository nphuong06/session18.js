import React, { useReducer } from "react";

type Action =
    | { type: "ADD_TODO"; payload: string }
    | { type: "REMOVE_TODO"; payload: number }
    | { type: "SET_TODOS"; payload: string[] };

const reducer = (state: string[], action: Action): string[] => {
    switch (action.type) {
        case "ADD_TODO":
            return [...state, action.payload];
        case "REMOVE_TODO":
            return state.filter((_, i) => i !== action.payload);
        case "SET_TODOS":
            return action.payload;
        default:
            return state;
    }
};

const TodoApp: React.FC = () => {
    const [todos, dispatch] = useReducer(reducer, [] as string[]);
    const [task, setTask] = React.useState<string>("");
    React.useEffect(() => {
        try {
            const raw = localStorage.getItem("todos");
            if (!raw) return;
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed) && parsed.every((x) => typeof x === "string")) {
                dispatch({ type: "SET_TODOS", payload: parsed as string[] });
            }
        } catch (err) {
            console.warn("Không thể parse todos từ localStorage", err);
        }
    }, []);
    React.useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(todos));
    }, [todos]);

    const handleAdd = (): void => {
        const value = task.trim();
        if (!value) return;
        dispatch({ type: "ADD_TODO", payload: value });
        setTask("");
    };

    const handleDelete = (idx: number): void => {
        dispatch({ type: "REMOVE_TODO", payload: idx });
    };

    return (
        <div style={{ width: 400, margin: "50px auto", fontFamily: "Arial" }}>
            <input
                type="text"
                placeholder="Nhập tên công việc"
                value={task}
                onChange={(e) => setTask(e.target.value)}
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

            {todos.map((todo, idx) => (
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
