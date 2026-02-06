export function ModalTitleBar({ title, onClose }) {
    return (
        <>
            <div className="modal-title-bar">
                <strong>{title}</strong>
                <button className="cancel" onClick={onClose}>❌</button>
            </div>
            <hr/>
        </>
    )
}