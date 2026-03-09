import { useRef, useState } from "react";
import NewTask from "./NewTask";
import { Trash, Pencil, Plus } from 'lucide-react';

let disabledAddTaskButton = false;
export default function Tasks({ taskList, onTaskAdd, onTaskDelete, onClickTaskEdit }) {
    console.log("Tasks Rendered");
    const commonButtonClasses = "text-stone-50 bg-stone-800 hover:bg-stone-950 cursor-pointer px-6 py-2 rounded-md";
    const tableCellClasses = "border border-stone-800 p-2";
    const [renderNewTaskForm, setRenderNewTaskForm] = useState(false);
    const [selectedTaskForEdit, setSelectedTaskForEdit] = useState(null);
    function showNewTaskForm() {
        setSelectedTaskForEdit(null);
        setRenderNewTaskForm(true);
        disabledAddTaskButton = true;
    }
    function onTaskCancel() {
        setRenderNewTaskForm(false);
        disabledAddTaskButton = false;
        setSelectedTaskForEdit(null);
    }
    // onTaskAdd is handled by parent, so just close form here
    function handleTaskAdd(taskDetails) {
        onTaskAdd({ ...taskDetails, taskID: Math.random().toString() });
        onTaskCancel();
    }
    function handleTaskEdit(id){
        const task = taskList?.find((task) => task?.taskID === id);
        setSelectedTaskForEdit(task);
        setRenderNewTaskForm(true);
        disabledAddTaskButton = true;
    }
    return (
        <section>
            <h2
                className="text-sm font-bold uppercase text-stone-500 mb-4 flex items-center justify-between text-center"
            >Tasks
                <button
                    disabled={disabledAddTaskButton}
                    onClick={showNewTaskForm}
                    className={`${commonButtonClasses} text-sm disabled:cursor-not-allowed disabled:bg-stone-400 disabled:hover:bg-stone-400 flex items-center`}
                >
                    <Plus className="w-4 h-4" />
                    Add Task
                </button>
            </h2>
            {taskList.length > 0 ? (
                <table className="w-full table-auto border-collapse border border-stone-800 rounded-2xl overflow-hidden">
                    <thead className="bg-stone-200 border-b-2 border-stone-800">
                        <tr className="text-center text-stone-500 uppercase text-sm font-bold">
                            <th className={tableCellClasses}>Task</th>
                            <th className={tableCellClasses}>Task Deadline</th>
                            <th className={tableCellClasses}>Status</th>
                            <th className={tableCellClasses}>Actions</th>
                        </tr>
                    </thead>
                    <tbody className="text-left text-stone-700 text-sm p-2 bg-stone-50">
                        {taskList.map((task) => {
                            return (
                                <tr key={task?.taskID} >
                                    <td className={tableCellClasses}>{task?.taskName}</td>
                                    <td className={tableCellClasses}>{task?.deadline}</td>
                                    <td className={tableCellClasses}>{task?.status}</td>
                                    <td className={`p-3 flex items-center justify-center gap-4`}>
                                        <button
                                            title="Delete Task"
                                            onClick={() => onTaskDelete(task?.taskID)}
                                            className="group"
                                        >
                                            <Trash className="w-4 h-4 text-red-600 group-hover:text-red-700 cursor-pointer" />
                                        </button>
                                        <button
                                            title="Edit Task"
                                            onClick={() => handleTaskEdit(task?.taskID)}
                                            className="group"
                                        >
                                        <Pencil
                                            
                                            className="w-4 h-4 text-green-600 hover:text-green-700 cursor-pointer" />
                                        </button>

                                    </td>
                                </tr>
                            )
                        }
                        )}
                    </tbody>
                </table>

            ) : (<p>No Tasks Found</p>)}
            {renderNewTaskForm && (
                <NewTask onTaskAdd={handleTaskAdd} onTaskCancel={onTaskCancel} selectedTask={selectedTaskForEdit} />
            )}
        </section>
    );
}