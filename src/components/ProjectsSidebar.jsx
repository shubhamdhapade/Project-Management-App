import ProjectButton from "./ProjectButton";
import { useRef, useEffect } from "react";
import Modal from "../assets/common/Modal";
import SelectedProject from "./SelectedProject";
import { showToasterMessage } from "../assets/common/Toaster";
import { Eye } from 'lucide-react';


export default function ProjectsSidebar({
    onCreateNewProject,
    projectList,
    onDeleteProject,
    onUpdateProject,
    onProjectSelect,
    onClearProjectSelect,
    selectedProjectId,
}) {
    console.log("ProjectsSidebar Rendered");
    const dialog = useRef();

    const selectedProjectDetails = projectList.find(p => p.id === selectedProjectId);

    useEffect(() => {
        if (selectedProjectId && selectedProjectId !== null) {
            dialog.current.showModal();
        } else {
            dialog.current.close();
        }
    }, [selectedProjectId]);


    function handleProjectSelect(projectId) {
        onProjectSelect(projectId);
    }

    function onDelete() {
        onDeleteProject(selectedProjectId);
        showToasterMessage("Project Deleted Successfully!", "success");
    }

    return (
        <>
            <Modal ref={dialog}
                onClose={onClearProjectSelect}
                onDelete={onDelete}
                onUpdate={onUpdateProject}
            >
                {selectedProjectDetails &&
                    <SelectedProject
                        onReset={onClearProjectSelect}
                        onDelete={onDelete}
                        onUpdateProject={onUpdateProject}
                        project={selectedProjectDetails}
                    />}
            </Modal>
            <aside
                className="w-1/3 px-8 py-16 bg-stone-900 text-stone-50 md:w-72 rounded-r-xl"
            >
                <h2
                    className="mb-8 font-bold uppercase md:text-xl text-stone-200 text-center justify-center"
                >
                    Projects
                </h2>
                <div
                    className="text-center justify-center mx-auto"
                >
                    <ProjectButton
                        onClick={onCreateNewProject}>
                        + Add Project
                    </ProjectButton>
                </div>
                <ul
                    className="mt-8"
                >
                    {projectList.map((project) => {
                        let cssClasses = "w-full text-left px-2 py-1 rounded-sm my-1 hover:text-stone-200 hover:bg-stone-800 transition-colors duration-200";
                        if (project?.id === selectedProjectId) {
                            cssClasses += " bg-stone-800 text-stone-200";
                        } else {
                            cssClasses += " text-stone-400";
                        }
                        return (
                            <li key={project.id}>
                                <button
                                    onClick={() => handleProjectSelect(project?.id)}
                                    className={`${cssClasses} flex items-center gap-2 justify-between cursor-pointer`}>
                                    {project?.title}
                                    <Eye className="w-4 h-4 inline-block ml-2" />
                                </button>
                            </li>
                        );
                    })}
                </ul>
            </aside>
        </>

    );
}
