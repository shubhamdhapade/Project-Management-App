import { useRef, useState } from "react";
import Input from "../assets/common/Input";
import { showToasterMessage } from "../assets/common/Toaster";
import Tasks from "./Tasks";
import { Trash, X, Save } from 'lucide-react';

export default function SelectedProject({ project, onReset, onDelete, onUpdateProject }) {
    console.log("SelectedProject Rendered");
    console.log("Selected Project Details: ", project);
    const description = useRef();
    const startDate = useRef();
    const deadline = useRef();
    const techStack = useRef();
    const commonButtonClasses = "text-stone-50 bg-stone-800 hover:bg-stone-950 cursor-pointer px-6 py-2 rounded-md";
    let selectedTask;
    function onUpdate() {
        const enteredDescription = description.current.value;
        const enteredStartDate = startDate.current.value;
        const enteredDeadline = deadline.current.value;
        const enteredTechStack = techStack.current.value;
        const enteredTaskTask = project?.tasks || [];
        if (enteredDescription.trim() === "" || enteredStartDate.trim() === "" || enteredDeadline.trim() === "" || enteredTechStack.trim() === "") {
            showToasterMessage("Please fill in all project details.", "info");
            return;
        }
        const updatedDetails = {
            description: enteredDescription,
            startDate: enteredStartDate,
            deadline: enteredDeadline,
            techStack: enteredTechStack,
            updatedDate: new Date().toISOString(),
            tasks: enteredTaskTask
        };
        onUpdateProject(project?.id, updatedDetails);
        showToasterMessage("Project Details Updated Successfully!", "success");
        onReset();
    }
    function onTaskAdd(taskDetails) {
        const enteredTaskTask = [...(project?.tasks || []), taskDetails];
        const updatedDetails = {
            ...project,
            updatedDate: new Date().toISOString(),
            tasks: enteredTaskTask
        };
        onUpdateProject(project?.id, updatedDetails);
        showToasterMessage("New Task Added Successfully!", "success");
    }
    function onTaskDelete(taskId) {
        const enteredTaskTask = project?.tasks?.filter((task) => task?.taskID !== taskId);
        const updatedDetails = {
            ...project,
            updatedDate: new Date().toISOString(),
            tasks: enteredTaskTask
        };
        onUpdateProject(project?.id, updatedDetails);
        showToasterMessage("Task Deleted Successfully!", "success");
    }
    return (
        <div
            className="w-140"
        >
            <header
                className="mb-4 border-b-2 border-stone-300 "
            >
                <div
                    className="flex items-center justify-between"
                >
                    <h2
                        className="text-stone-600 mb-2 text-3xl font-bold uppercase"
                    >{project?.title}</h2>
                    <button
                        onClick={onReset}
                        className="bg-transparent text-stone-500 hover:text-stone-950 cursor-pointer px-6 py-2 rounded-md"
                    >
                        <span>X</span>
                    </button>
                </div>

            </header>
            <main>
                <Input ref={description} label="Description" defaultValue={project?.description} isInput={false} />
                <Input ref={startDate} label="Start Date" defaultValue={project?.startDate} isInput={true} type="date" />
                <Input ref={deadline} label="Deadline" defaultValue={project?.deadline} isInput={true} type="date" />
                <Input ref={techStack} label="Tech Stack" defaultValue={project?.techStack} isInput={true} />
                <Tasks onTaskAdd={onTaskAdd} onTaskDelete={onTaskDelete} taskList={project?.tasks || []}  />
            </main>
            <footer
                className="flex items-end justify-end gap-4 my-4 mt-4"
            >
                <button
                    className={`${commonButtonClasses} flex items-center gap-1`}
                    onClick={onReset}
                >
                    <X className="w-4 h-4" />
                    Cancel
                </button>
                <button
                    onClick={onUpdate}
                    className={`${commonButtonClasses} flex items-center gap-1`}
                >
                    <Save className="w-4 h-4" />
                    Save
                </button>
                <button
                    onClick={onDelete}
                    className={`${commonButtonClasses} flex items-center gap-1`}
                >
                    <Trash className="w-4 h-4" />
                    Delete
                </button>
            </footer>
        </div>
    );
}