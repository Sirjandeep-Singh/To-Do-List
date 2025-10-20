import Project from "./project";
class ProjectContainer {
    ProjectListArray;
    trackInUse;
    
    constructor(){
        this.trackInUse = -1;
        this.ProjectListArray = [];
    }
    
    addProject(title,description = null){
        let newProject = new Project(title, description);
        this.ProjectListArray.push(newProject);
    }

    removeProject(uqid){
        this.ProjectListArray = this.ProjectListArray.filter(project => project.uniqueID !== uqid);
    }
};

export default ProjectContainer;