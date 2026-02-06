import {Modal} from "../../../components/Modal.jsx";
import {createPortal} from "react-dom";
import {Form, redirect, useLoaderData, useNavigate, useSubmit} from "react-router-dom";
import {deleteTodo, fetchTodos, updateTodo} from "../api/todos-api.js";
import {ModalTitleBar} from "../../../components/ModalTitleBar.jsx";
import {ModalActions} from "../../../components/ModalActions.jsx";
import {useEffect, useRef, useState} from "react";

export function Item() {
    const [todoText, setTodoText] = useState("");
    const navigate = useNavigate();
    const data = useLoaderData();
    const submit = useSubmit();
    
    useEffect(() => {
        setTodoText(data.text);
    }, []);

    function handleTodoTextChange(event) {
        setTodoText(event.target.value);
    }
    
    function handleOnClose(result) {
        navigate("/");
    }
    
    function handleUpdate(event) {
        event.preventDefault();
        submit({
            text: todoText,
        }, {
            method: "POST"
        });
    }
    
    function handleDelete(event) {
        event.preventDefault();
        submit({
            text: todoText,
        }, {
            method: "DELETE"
        });
    }

    return createPortal(
        <>
            {!data && (
                <Modal onClose={handleOnClose}>
                    <ModalTitleBar title="Error" onClose={handleOnClose}></ModalTitleBar>
                    <p>Not found!</p>
                </Modal>
            )}
            {data && (
                <Modal onClose={handleOnClose}>
                    <ModalTitleBar title="Your Todo" onClose={handleOnClose}></ModalTitleBar>
                    <div className="dialog-content" style={{display: "flex", flexDirection: "column"}}>
                        <input type="text" id="text" name="text" value={todoText} onChange={handleTodoTextChange}/>
                    </div>
                    <ModalActions>
                        <form onSubmit={handleDelete}>
                            <button className="danger" type="submit">Delete</button>
                        </form>
                        <form onSubmit={handleUpdate}>
                            <button className="primary" type="submit">Update</button>
                        </form>
                    </ModalActions>
                </Modal>
            )}
        </>,
        document.getElementById("dialog"),
    );
}

export function loader({ params }) {
    const id = params.id;
    const todos = fetchTodos();
    return todos.find((todo) =>  todo.id === id);
}

export async function action({ params, request }) {
    const form = await request.formData();
    const data = Object.fromEntries(form);
    if (request.method === "DELETE") {
        deleteTodo(params.id);
    } else if (request.method === "POST") {
        updateTodo(params.id, data.text);
    }
    return redirect("/");
}