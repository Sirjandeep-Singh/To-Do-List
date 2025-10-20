import addcardEventListener from "./addeventlistener";
import addProjectDOM from "./addProjectDOM";
const buildProjectDOM = function(MyProjectContainer,state){
    state.value = "home";
    for(let project of MyProjectContainer.ProjectListArray){
        addProjectDOM(project);
        addcardEventListener(project.uniqueID, MyProjectContainer, state);
    }
};

export default buildProjectDOM;