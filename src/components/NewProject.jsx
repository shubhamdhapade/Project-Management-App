import { useRef } from "react";
import Input from "../assets/common/Input";
import { showToasterMessage } from "../assets/common/Toaster";

export default function NewProject({ onAddProject, onCancel }) {
    const title = useRef();
    const description = useRef();
    const startDate = useRef();
    const deadline = useRef();
    function saveProjectDetails() {
        const entteredTitle = title.current.value;
        const enteredDescription = description.current.value;
        const enteredStartDate = startDate.current.value;
        const enteredDeadline = deadline.current.value;
        if(entteredTitle.trim() === "" || enteredDescription.trim() === "" || enteredStartDate.trim() === "" || enteredDeadline.trim() === "") {
            showToasterMessage("Please fill in all project details.", "info");
            return;
        }
        onAddProject({
            title: entteredTitle,
            description: enteredDescription,
            startDate: enteredStartDate,
            deadline: enteredDeadline,
            createdDate: new Date().toISOString(),
            updatedDate: new Date().toISOString(),
        });
    }
    return (
        <div
            className="w-[35rem] mt-16"
        >
            <menu
                className="flex items-center justify-end gap-4 my-4"
            >
                <li><button
                    onClick={onCancel}
                    className="text-stone-500 hover:text-stone-950 cursor-pointer px-6 py-2 rounded-md"
                >
                    Cancel</button></li>
                <li><button
                    onClick={saveProjectDetails}
                    className="text-stone-50 bg-stone-800 hover:bg-stone-950 cursor-pointer px-6 py-2 rounded-md"
                >Save</button></li>

            </menu>
            <div>
                <Input 
                    ref={title}
                    label="Project Name" 
                    isInput={true} type="text" 
                    required 
                />
                <Input 
                    ref={description}
                    label="Project Description" 
                    isInput={false} type="textarea" 
                    required
                />
                <Input 
                    ref={startDate}
                    label="Project Start Date" 
                    isInput={true} type="date" 
                    required
                />
                <Input 
                    ref={deadline}
                    label="Project Deadline" 
                    isInput={true} type="date" 
                    required
                />
            </div>
        </div>
    );
}