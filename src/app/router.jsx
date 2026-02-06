import {createBrowserRouter} from "react-router-dom";
import {Root} from "./routes/Root.jsx";
import {Todos, loader as todosLoader} from "../features/todos/components/Todos.jsx";
import {New, action as newAction} from "../features/todos/components/New.jsx";
import {Item, loader as itemLoader, action as itemAction} from "../features/todos/components/Item.jsx";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Root />,
        children: [
            {
                path: "/",
                element: <Todos />,
                loader: todosLoader,
                children: [
                    {
                        path: "new",
                        element: <New />,
                        action: newAction,
                    },
                    {
                        path: ":id",
                        element: <Item />,
                        loader: itemLoader,
                        action: itemAction,
                    }
                ]
            },
        ],
    }
])