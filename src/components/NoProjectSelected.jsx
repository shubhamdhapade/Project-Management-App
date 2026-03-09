import noProject from "../assets/images/no-projects.png";
import ProjectButton from "./ProjectButton";
export default function NoProjectSelected({onCreateNewProject}) {
    return(
        <div
            className="mt-24 text-center w-2/3"
        >
            <img
                src={noProject}
                alt="No Project Selected"
                className="mx-auto w-16 h-16 object-contain"
            />
            <h2
                className="text-xl font-bold text-stone-500 my-4"
            >
                No Project Selected
            </h2>
            <p
                className="text-stone-400 mb-4"
            >
                Please select a project from the sidebar or create a new one.
            </p>
            <p
                className="mt-8"
            >
                <ProjectButton 
                    onClick={onCreateNewProject}>
                    Create New Project
                </ProjectButton>
            </p>
        </div>
    );
}