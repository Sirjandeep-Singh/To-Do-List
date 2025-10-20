import style from "./styles.css";
import addProjectToDom from "./addProjectDOM";
import ProjectContainer from "./projectContainer";
import addcardEventListener from "./addeventlistener";
import addItemDOM from "./addItemDOM";
import gotohome from "./GoToHome";
import { saveContainer,loadContainer } from "./storage";
import buildProjectDOM from "./buildProjectDOM";

const Flow = function(){
    //Project Container and Current State of webpage
    let MyProjectContainer = new ProjectContainer();
    let state = new String();
    state.value = "home"
    //Load container
    loadContainer(MyProjectContainer);
    //load DOM If container is loaded
    if(MyProjectContainer.ProjectListArray.length > 0){
        buildProjectDOM(MyProjectContainer, state);
    }
    //AddProject modal dialog
    let projectDialog = document.getElementById('createProject');
    let itemDialog = document.getElementById('createItem');
    
    //Addition Button and its event listener
    const add = document.getElementById('add');
    
    add.addEventListener('click', () => {
        if(state.value == "home"){
            projectDialog.showModal();
        }else if(state.value == "projectItem"){
            itemDialog.showModal();
        }
    });


    //Submit Project Button and its event listener
    const submitProject = document.getElementById('submitProject');
    const closeProject = document.getElementById('closeProject');
    const submitItem = document.getElementById('submitItem');
    const closeItem = document.getElementById('closeItem');

    //Projectdialog Event Listeners 
    closeProject.addEventListener('click', (e) => {
        //close form
        projectDialog.close();
        //get fields from form
        const title = document.getElementById('titleProject');
        const description = document.getElementById('descriptionProject');

        //reset them
        title.value = "";
        description.value = "";

    });

    submitProject.addEventListener('click', (e) => {
        //prevent default form behaviour
        e.preventDefault();
        
        //get fields from form
        const title = document.getElementById('titleProject');
        const description = document.getElementById('descriptionProject');

        //check validity
        if(title.value.trim() === ""){
            title.value = "";
            title.reportValidity();
            return;
        }

        //if valid execute
        MyProjectContainer.addProject(
            title.value, 
            description?.value || null
        );

        projectDialog.close();

        addProjectToDom(MyProjectContainer.ProjectListArray[
                        MyProjectContainer.ProjectListArray.length - 1]);
        
        //add event listener to card
        addcardEventListener(MyProjectContainer.ProjectListArray[
                        MyProjectContainer.ProjectListArray.length - 1].uniqueID, 
                        MyProjectContainer,state);

        //reset form
        title.value = "";
        description.value = "";
        saveContainer(MyProjectContainer);
    }); 

    //Item Event Listeners
    closeItem.addEventListener('click', (e) => {
        //close form
        itemDialog.close();

        //get fields from form
        const title = document.getElementById('titleItem');
        const description = document.getElementById('descriptionItem');
        const startDate = document.getElementById('startDate');
        const endDate = document.getElementById('endDate');

        //reset them
        title.value = "";
        description.value = "";
        startDate.value = "";
        endDate.value = "";

    });

    submitItem.addEventListener('click', (e) => {
        //prevent default form behaviour
        e.preventDefault();
        
        //get fields from form
        const title = document.getElementById('titleItem');
        const description = document.getElementById('descriptionItem');
        const startDate = document.getElementById('startDate');
        const endDate = document.getElementById('endDate');

        //check validity
        if(title.value.trim() === ""){
            title.value = "";
            title.reportValidity();
            return;
        }

        //if valid execute
        MyProjectContainer.ProjectListArray[MyProjectContainer.trackInUse].addItem(
            title.value, 
            description?.value || null,
            startDate?.value || null,
            endDate?.value || null
        );

        itemDialog.close();

        addItemDOM(MyProjectContainer.ProjectListArray[
                        MyProjectContainer.trackInUse].itemListArray
                        [MyProjectContainer.ProjectListArray[MyProjectContainer.trackInUse]
                        .itemListArray.length - 1]);

        //add event listener to card
        addcardEventListener(MyProjectContainer.ProjectListArray[
                        MyProjectContainer.trackInUse].itemListArray
                        [MyProjectContainer.ProjectListArray[MyProjectContainer.trackInUse]
                        .itemListArray.length - 1].uniqueID, 
                        MyProjectContainer, state);

        //reset form
        title.value = "";
        description.value = "";
        startDate.value = "";
        endDate.value = "";
        saveContainer(MyProjectContainer);
    });

    //Home Button and its event listener
    const home = document.getElementById('home');

    home.addEventListener('click', ()=> {
        if(state != "home"){
            MyProjectContainer.trackInUse = -1;
            gotohome(MyProjectContainer,state);
        }
    })

}();