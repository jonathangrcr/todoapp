import {Link, NavLink, Outlet, useNavigate} from "react-router-dom";
import {RootContextProvider} from "../provider.jsx";

export function Root() {
    const navigate = useNavigate();
    
    function handleNewTodo() {
        navigate("/new");
    }
    return (
        <RootContextProvider>
            <header>
                <button className="primary" onClick={handleNewTodo}>Add New</button>
            </header>
            <main>
                <Outlet />
            </main>
        </RootContextProvider>
    )
}