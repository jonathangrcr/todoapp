import {Link, Outlet, useLoaderData} from "react-router-dom";
import {fetchTodos} from "../api/todos-api.js";

export function Todos() {
    const todos = useLoaderData();
    
    return (
        <>
            <h1>Todos</h1>
            <ul>
                {todos.map((todo) =>
                    <li key={todo.id}>
                        <Link to={`/${todo.id}`}>{todo.text}</Link>
                    </li>
                )}
            </ul>
            <Outlet />
        </>
    )
}

export function loader() {
    return fetchTodos();
}