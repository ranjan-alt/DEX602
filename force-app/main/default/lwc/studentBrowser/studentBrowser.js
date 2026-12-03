import { LightningElement , wire} from 'lwc';
import getStudents from "@salesforce/apex/StudentBrowser.getStudents";

export default class StudentBrowser extends LightningElement {
    // what we are doing here ?? we are convrerting an array into ab object using map method
//     constructor() {

//     super();
//     const studentNames = ['Rad', 'Stuart', 'Andres', 'Rahul', 'Amit', 'Simon'];
//     this.studentList = studentNames.map((studentName, index) => {
//         return {
//             'sobjectType': 'Contact',
//             'Name': studentName,
//             'PhotoUrl': '/services/images/photo/00380FakePictId',
//             'Id': index
//         };
//     });
// }
// ye upar bas code smajhne k liay that ab apex se krnge kaam 




// this is how we console the data just for understanding 
// students;
// @wire(getStudents,{instructorId:"", courseDeliveryId:""})wiredStudents({error, data}){
//     if(data){
//         this.students = data;
//         console.log("data from getStudents", this.students)
//     }
//     else if(error){
//         this.error= error;
//         console.log("error from getStudents", this.error);

//     }
// };

 @wire(getStudents,{instructorId:"", courseDeliveryId:""})students;
 
}