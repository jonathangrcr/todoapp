export function Modal({ children }) {
    return (
        <>
            <div className="backdrop"></div>
            <dialog className="modal" open>
                {children}
            </dialog>
        </>
    )
}