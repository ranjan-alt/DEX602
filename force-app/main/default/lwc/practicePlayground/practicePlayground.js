import { LightningElement, wire } from 'lwc';
import getStudents from '@salesforce/apex/PracticeStudentController.getStudents';
import addStudent from '@salesforce/apex/PracticeStudentController.addStudent'
import {refreshApex} from '@salesforce/apex'

export default class PracticePlayground extends LightningElement {
    studentName="";
    selectedCourse="";
    studentList=[];
    wiredStudentsResult;
    selectedStudent = "";
    
    get courseOptions(){
        return[
            {label:"LWC",value:"lwc"},
            {label:"Apex",value:"Apex"},
            {label:"soql",value:"soql"}
        ]
    }
    @wire(getStudents)// Page load hote hi DB se students fetch karega (React useEffect jaisa)
    wiredStudents(result){
        this.wiredStudentsResult= result
        if(result.data){
            this.studentList= result.data;
        }
        else if (result.error){
            console.error('Error fetching students', error) 
        }
    }


    handleNameChange(event){
        this.studentName= event.target.value

    }
    handleCourseChange(event){
        this.selectedCourse=event.detail.value;
    }

    async handleAddStudent(){
        if(!this.studentName){
            return
        }
        // this.studentList=[...this.studentList,{
        //     id:Date.now(),
        //     name:this.studentName,
        //     course:this.selectedCourse
        // }]

        /// seedha salesforce database me save
        await addStudent({
            studentName:this.studentName,
            course:this.selectedCourse
        })
        this.studentName="";
        this.selectedCourse=[];

        await refreshApex(this.wiredStudentsResult)

    }

    handleStudentSelect(event) {
    this.selectedStudent = event.detail;
}

}