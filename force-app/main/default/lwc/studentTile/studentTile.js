//ques what is lightining component??
// //wrapper for your ui elements
import { LightningElement,api } from 'lwc'; 


export default class StudentTile extends LightningElement {
  @api  isSelected=false; 
    //type--boolean -- default type is private, 
    // api decorator is used for making a property public when isExposed is false, when true it is global
    //vimp all properties are reactive except objects and arrays  means whenever you change its value it is going to trigger the rerending of the template
    // also every component has a tempalate
    // so in order to make the arrays and objects reacative use @track decorator

    @api student={Name:"ranjan",photoUrl:"/services/images/photo/00380FakePictId"};
    //shuru me ye wala object set hota hai @api lagne se student property public ban jati hai 
    // Iska matlab hai ki agar bahar (parent component) se koi data nahi aata, toh fallback ke taur par "ranjan" use karo.

    connectedCallback(){
        console.log("studentTile connected",JSON.stringify(this.student))
    }

    //getter function 
    get tileSelected(){
        return this.isSelected?"tile selected":"tile"
    }


    studentClick(){
        alert(`student clicked,${this.student.Name}`);
        console.log(`selected student is , ${this.student.Name}`)
    }

}