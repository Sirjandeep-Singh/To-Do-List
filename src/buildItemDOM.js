import addItemDOM from "./addItemDOM";
import addcardEventListener from "./addeventlistener";

const buildItemDOM = function(MyProjectContainer, project, state){
    //enter the title of project into the content div
    const contentDiv = document.getElementById('content');
    let projectTitleDiv = document.createElement('div');
    projectTitleDiv.classList.add('projectTitle');
    projectTitleDiv.textContent = `Project Name: ${project.title}`;
    contentDiv.appendChild(projectTitleDiv);
    state.value = "projectItem";
    for(let item of project.itemListArray){
        addItemDOM(item);
        addcardEventListener(item.uniqueID,MyProjectContainer,state);
    }
};

export default buildItemDOM;