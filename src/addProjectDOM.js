const addProjectDOM = function(Project){
    let ProjectName = Project.title;
    let ProjectDescription = Project.description;
    let uniqueID = Project.uniqueID
    //parent content Div
    let contentDiv = document.getElementById('content');
    //create cardDiv
    let cardDiv = document.createElement('div');
    cardDiv.classList.add('card');
    //create titleDiv
    let titleDiv = document.createElement('div');
    titleDiv.classList.add('title');
    titleDiv.textContent = ProjectName;
    //create buttondiv
    let buttonDiv = document.createElement('div');
    buttonDiv.classList.add('buttons');
    //create buttons and add to button div
    //Up
    let up = document.createElement('button');
    up.textContent = String.fromCodePoint(11014);
    up.classList.add("up");
    //down
    let down = document.createElement('button');
    down.textContent = String.fromCodePoint(11015);
    down.classList.add("down");
    //go
    let go = document.createElement('button');
    go.textContent = String.fromCodePoint(10145);
    go.classList.add("go");
    //remove
    let remove = document.createElement('button');
    remove.textContent = String.fromCodePoint(10006);
    remove.classList.add("remove");
    //append to button class
    buttonDiv.appendChild(up);
    buttonDiv.appendChild(down);
    buttonDiv.appendChild(go);
    buttonDiv.appendChild(remove);
    //create description div
    let descDiv = document.createElement('div');
    descDiv.classList.add('description');
    descDiv.textContent = ProjectDescription;
    //assign uniqueID
    cardDiv.id = uniqueID;
    //create structure
    contentDiv.appendChild(cardDiv);
    cardDiv.appendChild(titleDiv);
    cardDiv.appendChild(buttonDiv);
    cardDiv.appendChild(descDiv);
}
export default addProjectDOM;