import buildItemDOM from "./buildItemDOM";
import buildProjectDOM from "./buildProjectDOM";
import { saveContainer,loadContainer } from "./storage";

const addcardEventListener = function(uqid, MyProjectContainer,state){
    let card = document.getElementById(uqid);
    let contentDiv = document.getElementById('content');
    //add event listener
    card.addEventListener('click', (e) => {
        //check for valid button click 
        const buttonParent = e.target.closest('.buttons');
        if(!buttonParent) return; // click outside buttons div
        
        //logic for all options
        
        //1.go
        if(e.target.classList.contains('go')){
            //CHANGE DOM
            let contentDiv = document.getElementById('content');
            contentDiv.innerHTML = "";
            MyProjectContainer.trackInUse = MyProjectContainer.ProjectListArray
            .findIndex(project => project.uniqueID === card.id);
            //BUILD NEW DOM
            buildItemDOM(MyProjectContainer, MyProjectContainer.ProjectListArray[MyProjectContainer.trackInUse],state);
        }

        //2.remove
        if(e.target.classList.contains('remove')){
            //DOM REMOVE
            card.remove();

            if(MyProjectContainer.trackInUse < 0){
                let index = MyProjectContainer.ProjectListArray.findIndex(project => project.uniqueID == uqid);
                //removing project using splice
                MyProjectContainer.ProjectListArray.splice(index,1);
            }else{
                let index = MyProjectContainer.ProjectListArray[MyProjectContainer.trackInUse].itemListArray.findIndex(item => item.uniqueID == uqid);
                //removing item using splice
                MyProjectContainer.ProjectListArray[MyProjectContainer.trackInUse].
                itemListArray.splice(index,1);  
            }

            saveContainer(MyProjectContainer);
        }
        
        //3.Priority Up
        if(e.target.classList.contains('up')){
            if(MyProjectContainer.trackInUse < 0){
                let index = MyProjectContainer.ProjectListArray.findIndex(project => project.uniqueID == uqid);
                //swapping projects
                if(index > 0 ){
                let temp = MyProjectContainer.ProjectListArray[index];
                MyProjectContainer.ProjectListArray[index] = MyProjectContainer.ProjectListArray[index - 1];
                MyProjectContainer.ProjectListArray[index - 1] = temp;
                saveContainer(MyProjectContainer);
                contentDiv.innerHTML = "";
                buildProjectDOM(MyProjectContainer, state);
                }
                }else{
                let index = MyProjectContainer.ProjectListArray[MyProjectContainer.trackInUse].itemListArray.findIndex(item => item.uniqueID == uqid);
                //swapping items 
                if(index > 0 ){
                let temp = MyProjectContainer.ProjectListArray[MyProjectContainer.trackInUse].itemListArray[index];
                MyProjectContainer.ProjectListArray[MyProjectContainer.trackInUse].itemListArray[index] = MyProjectContainer.ProjectListArray[MyProjectContainer.trackInUse].itemListArray[index - 1];;
                MyProjectContainer.ProjectListArray[MyProjectContainer.trackInUse].itemListArray[index - 1] = temp;
                saveContainer(MyProjectContainer);
                contentDiv.innerHTML = "";
                buildItemDOM(MyProjectContainer, MyProjectContainer.ProjectListArray[MyProjectContainer.trackInUse],state);
                }
            }
        }

        //4.Priority Down
        if(e.target.classList.contains('down')){
            if(MyProjectContainer.trackInUse < 0){
                let index = MyProjectContainer.ProjectListArray.findIndex(project => project.uniqueID == uqid);
                //swapping projects
                if(index < MyProjectContainer.ProjectListArray.length - 1){
                let temp = MyProjectContainer.ProjectListArray[index];
                MyProjectContainer.ProjectListArray[index] = MyProjectContainer.ProjectListArray[index + 1];
                MyProjectContainer.ProjectListArray[index + 1] = temp;
                saveContainer(MyProjectContainer);
                contentDiv.innerHTML = "";
                buildProjectDOM(MyProjectContainer, state);
                }
                }else{
                let index = MyProjectContainer.ProjectListArray[MyProjectContainer.trackInUse].itemListArray.findIndex(item => item.uniqueID == uqid);
                //swapping items 
                if(index < MyProjectContainer
                    .ProjectListArray[MyProjectContainer.trackInUse]
                    .itemListArray.length - 1 ){
                let temp = MyProjectContainer.ProjectListArray[MyProjectContainer.trackInUse].itemListArray[index];
                MyProjectContainer.ProjectListArray[MyProjectContainer.trackInUse].itemListArray[index] = MyProjectContainer.ProjectListArray[MyProjectContainer.trackInUse].itemListArray[index + 1];;
                MyProjectContainer.ProjectListArray[MyProjectContainer.trackInUse].itemListArray[index + 1] = temp;
                saveContainer(MyProjectContainer);
                contentDiv.innerHTML = "";
                buildItemDOM(MyProjectContainer, MyProjectContainer.ProjectListArray[MyProjectContainer.trackInUse],state);
                }
            }
        }

    });
};

export default addcardEventListener;