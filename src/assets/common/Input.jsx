import { forwardRef } from "react";
const Input = forwardRef(function Input({ label, isInput, ...props }, ref) {
    const inputTextareaClass = "focus:outline-none focus:border-stone-600  w-full p-1 rounded-md border-2 text-stone-600 bg-stone-200 border-stone-300"
    return (
        <p
            className="flex flex-col gap-1 my-4"
        >
            <label
                className="text-sm font-bold uppercase text-stone-500"
            >
                {label}
            </label>
            {isInput ?
                <input 
                    ref={ref}
                    {...props}
                    placeholder={label}
                    className={inputTextareaClass}
                />
                :
                <textarea 
                    ref={ref} 
                    {...props}
                    placeholder={label}
                    rows="4"
                    className={`${inputTextareaClass} resize-none overflow-y-auto`}
                />}
        </p>
    );
});
export default Input;