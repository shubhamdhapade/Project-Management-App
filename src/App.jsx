import NewProject from "./components/NewProject"
import NoProjectSelected from "./components/NoProjectSelected"
import ProjectsSidebar from "./components/ProjectsSidebar"
import { useState } from "react";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { showToasterMessage } from "./assets/common/Toaster";

function App() {
  console.log("App Rendered");
  const [projectState, setProjectState] = useState({
    projects: [],
    selectedProjectId: undefined,
  });

  function addProject(projectDetails) {
    setProjectState((prevState) => {
      const newProjectDetails = {
        ...projectDetails,
        id: Math.random().toString()
      };
      return {
        ...prevState,
        selectedProjectId: undefined,
        projects: [...prevState.projects, newProjectDetails],
      };
    });
    showToasterMessage("Project Details Created Successfully!", "success");
  }

  function handleSelectProject(id) {
    setProjectState((prevState) => ({
      ...prevState,
      selectedProjectId: id,
    }));
  }

  function handleDeselectProject() {
    setProjectState((prevState) => ({
      ...prevState,
      selectedProjectId: undefined,
    }));
  }

  function handleStartAddProject() {
    setProjectState((prevState) => ({
      ...prevState,
      selectedProjectId: null,
    }));
  }

  function deleteProject(projectId) {
    setProjectState((prevState) => ({
      ...prevState,
      projects: prevState.projects.filter((project) => project.id !== projectId),
      selectedProjectId: undefined,
    }));
  }

  function updateProject(projectId, updatedProjectDetails) {
    console.log("Updated Project Details(App.jsx): ", updatedProjectDetails);
    setProjectState((prevState) => ({
      ...prevState,
      projects: prevState.projects.map((project) => {
        if (project.id === projectId) {
          return {
            ...project,
            ...updatedProjectDetails,
          };
        }
        return project;
      }),
    }));
    console.log(projectState.projects);
  }

  let content;
  if (projectState.selectedProjectId === undefined) {
    content = <NoProjectSelected onCreateNewProject={handleStartAddProject} />

  } else if (projectState.selectedProjectId === null) {
    content = <NewProject onAddProject={addProject} onCancel={handleDeselectProject} />
  }
  
  return (<>
    <ToastContainer />
    <main
      className="h-screen my-8 flex gap-8 m-0!"
    >
      <ProjectsSidebar
        onProjectSelect={handleSelectProject}
        onClearProjectSelect={handleDeselectProject}
        onDeleteProject={deleteProject}
        onUpdateProject={updateProject}
        onCreateNewProject={handleStartAddProject}
        projectList={projectState.projects}
        selectedProjectId={projectState.selectedProjectId} />
      {content}
    </main>
  </>

  )
}

export default App;