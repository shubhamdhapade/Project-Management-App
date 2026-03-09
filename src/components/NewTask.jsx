import Input from "../assets/common/Input";
import Radio from "../assets/common/Radio";
import { useRef } from "react";
import { showToasterMessage } from "../assets/common/Toaster";
import { Save,X } from 'lucide-react';

export default function NewTask({ onTaskAdd, onTaskCancel, selectedTask }) {
    console.log("NewTask Rendered");
    const taskName = useRef();
    const taskDescription = useRef();
    const startDate = useRef();
    const deadline = useRef();
    const assignedTo = useRef();
    const status = useRef();
    function saveTaskDetails() {
            const enteredTaskName = taskName.current.value;
            const enteredTaskDescription = taskDescription.current.value;
            const enteredStartDate = startDate.current.value;
            const enteredDeadline = deadline.current.value;
            const enteredAssignedTo = assignedTo.current.value;
            const enteredStatus = status.current.value;
            if(enteredTaskName.trim() === "" || enteredTaskDescription.trim() === "" || enteredStartDate.trim() === "" || enteredDeadline.trim() === "" || enteredAssignedTo.trim() === "" || enteredStatus.trim() === "") {
                showToasterMessage("Please fill in all task details.", "info");
                return;
            }
            onTaskAdd({
                taskName: enteredTaskName,
                taskDescription: enteredTaskDescription,
                startDate: enteredStartDate,
                deadline: enteredDeadline,
                assignedTo: enteredAssignedTo,
                status: enteredStatus,
                createdDate: selectedTask?.createdDate || new Date().toISOString(),
                updatedDate: new Date().toISOString(),
                taskID: selectedTask?.taskID || Math.random().toString()
            });
            onTaskCancel();
    }
    return (
        <section className="bg-stone-100 p-6 rounded-md mt-2 shadow-md">
            <Input label="Task Name" isInput={true} type="text" ref={taskName} defaultValue={selectedTask?.taskName || ""} required />
            <Input label="Task Description" isInput={false} type="textarea" ref={taskDescription} defaultValue={selectedTask?.taskDescription || ""} required />
            <Input label="Start Date" isInput={true} type="date" ref={startDate} defaultValue={selectedTask?.startDate || ""} required />
            <Input label="Task Deadline" isInput={true} type="date" ref={deadline} defaultValue={selectedTask?.deadline || ""} required />
            <Input label="Assigned To" isInput={true} type="text" ref={assignedTo} defaultValue={selectedTask?.assignedTo || ""} required />
            <Radio label="Status" name="status"
                defaultValue={selectedTask?.status || ""}
                ref={status} radioList={[
                { label: "To Do", value: "To do" },
                { label: "In Progress", value: "In Progress" },
                { label: "Done", value: "Done" },
            ]} />
            <footer className="flex items-end justify-end gap-4">
                <button
                    onClick={onTaskCancel}
                    className="text-stone-500 hover:text-stone-950 cursor-pointer px-6 py-2 rounded-md border border-stone-500 flex items-center gap-1"
                > 
                    <X className="w-4 h-4" />
                    Cancel</button>
                <button
                    onClick={saveTaskDetails}
                    className="text-stone-50 bg-stone-800 hover:bg-stone-950 cursor-pointer px-6 py-2 rounded-md flex items-center gap-1"
                > 
                    <Save className="w-4 h-4" />
                    Save Task</button>
            </footer>

        </section>
    );
}