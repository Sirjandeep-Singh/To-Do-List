const addItemDOM = function(item){
    let ItemName = item.title;
    let ItemDescription = item.description;
    let uniqueID = item.uniqueID;
    //parent content Div
    let contentDiv = document.getElementById('content');
    //create cardDiv
    let cardDiv = document.createElement('div');
    cardDiv.classList.add('card');
    //create titleDiv
    let titleDiv = document.createElement('div');
    titleDiv.classList.add('title');
    titleDiv.textContent = ItemName;
    //create date Div
    let dateDiv = document.createElement('div');
    dateDiv.classList.add('dates');
    if(item.startDate != null && item.endDate != null){
        dateDiv.textContent = `Start Date: ${item.startDate}| End Date: ${item.endDate}`;
    }else if(item.endDate != null){
        dateDiv.textContent = `Start Date: -| End Date: ${item.endDate}`;
    }else if(item.startDate != null){
        dateDiv.textContent = `Start Date: ${item.startDate}| End Date: -`;
    }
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
    //remove
    let remove = document.createElement('button');
    remove.textContent = String.fromCodePoint(10006);
    remove.classList.add("remove");
    //append to button class
    buttonDiv.appendChild(up);
    buttonDiv.appendChild(down);
    buttonDiv.appendChild(remove);
    //create description div
    let descDiv = document.createElement('div');
    descDiv.classList.add('description');
    descDiv.textContent = ItemDescription;
    //assign uniqueID
    cardDiv.id = uniqueID;
    //create structure
    contentDiv.appendChild(cardDiv);
    cardDiv.appendChild(titleDiv);
    cardDiv.appendChild(buttonDiv);
    cardDiv.appendChild(descDiv);
    titleDiv.append(dateDiv);
};

export default addItemDOM;