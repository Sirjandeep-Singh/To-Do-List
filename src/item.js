class Item{
    constructor(title,description,start,end){
        this.uniqueID = this.uqid = crypto.randomUUID();
        this.title = title;
        this.description = description;
        this.startDate = start;
        this.endDate = end;
    }
};

export default Item;