const saveContainer = function(container){
    localStorage.setItem("MyProjectContainer", JSON.stringify(container));
}

const loadContainer = function(container){
    let stored = localStorage.getItem("MyProjectContainer");
    if(stored){
        let parsed = JSON.parse(stored);
        container.ProjectListArray = parsed.ProjectListArray || [];
    }
}

export {saveContainer, loadContainer};