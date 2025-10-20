import buildProjectDOM from "./buildProjectDOM";
const GoToHome = function(MyProjectContainer,state){
    const contentDiv = document.getElementById('content');
    contentDiv.innerHTML = "";
    buildProjectDOM(MyProjectContainer, state);
}

export default GoToHome;