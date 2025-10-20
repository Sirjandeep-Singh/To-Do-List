import styles from "./styles.css";
import Item from "./item";

class Project{
    itemListArray = [];
    constructor(title,description){
        this.title = title;
        this.uniqueID = crypto.randomUUID();
        this.description = description;
    }

    addItem(title,description = null,start = null,end = null){
        let newitem = new Item(title, description, start, end);
        this.itemListArray.push(newitem);
    }

    removeItem(uqid){
        this.itemListArray = this.itemListArray.filter(item => item.uniqueID !== uqid);
    }

    changePriorityUp(uqid){
        let index = this.itemListArray.findIndex(item => item.uniqueID === uqid);
        if(index == -1) return;
        let temp = this.itemListArray[index];
        this.itemListArray[index] = this.itemListArray[index - 1];
        this.itemListArray[index - 1] = temp;
    }

    changePriorityDown(uqid){
        let index = this.itemListArray.findIndex(item => item.uniqueID === uqid);
        if(index == -1) return;
        let temp = this.itemListArray[index];
        this.itemListArray[index] = this.itemListArray[index + 1];
        this.itemListArray[index + 1] = temp;    
    }
};

export default Project;