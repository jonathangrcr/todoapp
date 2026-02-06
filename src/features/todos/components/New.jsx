import {Modal} from "../../../components/Modal.jsx";
import {createPortal} from "react-dom";
import {Form, redirect, useActionData, useNavigate} from "react-router-dom";
import {ModalTitleBar} from "../../../components/ModalTitleBar.jsx";
import {ModalActions} from "../../../components/ModalActions.jsx";
import {addTodo} from "../api/todos-api.js";

export function New() {
    const navigate = useNavigate();
    const error = useActionData();
    
    function handleOnClose() {
        navigate("/");
    }
    
    return createPortal(
        <Modal onClose={handleOnClose}>
            <ModalTitleBar title="New Todo" onClose={handleOnClose}></ModalTitleBar>
            <Form method="post">
                <div className="modal-content" style={{display: "flex", flexDirection: "column"}}>
                    <input style={{flex: "1"}} type="text" id="todo" name="todo" />
                    {error && <span className="validation-summary-item">{error}</span>}
                </div>
                <ModalActions>
                    <button className="primary" type="submit">Save</button>
                </ModalActions>
            </Form>
        </Modal>,
        document.getElementById("dialog")
    );
}

export async function action({ request }) {
    const form = await request.formData();
    const data = Object.fromEntries(form);
    if (data.todo.trim().length === 0) {
        return "Todo should not be empty";
    }
    addTodo(data.todo);
    return redirect("/");
}