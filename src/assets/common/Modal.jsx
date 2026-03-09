import { forwardRef, useImperativeHandle, useRef } from "react";
import { createPortal } from "react-dom";
const Modal = forwardRef(({onReset, children}, ref) => {
    const dialog = useRef();
    useImperativeHandle(ref, ()=>{
        return{
            showModal(){
                dialog.current.showModal();
            },
            close(){
                if (dialog.current && dialog.current.open) {
                    dialog.current.close();
                }
            }
        }
    });
    return createPortal(
        <dialog
            ref={dialog}
            onClose={onReset}
            className="border-none bg-amber-100 rounded-lg p-8 open:animate-slide-in backdrop:bg-black/65  justify-center items-center m-auto mx-auto  "
        >
            {children}
        </dialog>,
        document.getElementById('modal-root')
    );
});
export default Modal;