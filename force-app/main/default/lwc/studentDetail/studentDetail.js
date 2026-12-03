import { LightningElement, wire } from 'lwc';

// TODO #1: import the getRecord, getFieldValue, and getFieldDisplayValue functions from lightning/uiRecordApi
import { getRecord, getFieldValue, getFieldDisplayValue } from 'lightning/uiRecordApi';
import {NavigationMixin} from "lightning/navigation"

// TODO #2: We've imported the name field and placed it into an array for you.
//          To prepare for Lab 1, import the Description, Email, and Phone fields and add them to the array.
import FIELD_NAME from '@salesforce/schema/Contact.Name';
import FIELD_Description from '@salesforce/schema/Contact.Description';
import FIELD_Email from '@salesforce/schema/Contact.Email';
import FIELD_Phone from '@salesforce/schema/Contact.Phone';
const fields = [FIELD_NAME, FIELD_Description, FIELD_Email, FIELD_Phone];
//MIXIN is the keyword to apply functionality of other classes with already extended class
export default class StudentDetail extends NavigationMixin(LightningElement)  {
    // TODO #3: locate a valid Contact ID in your scratch org and store it in the studentId property.
    // Example: studentId = '003S000001SBAXEIA5';
    studentId = '003JX00001Dthz6YAB';

    // TODO #4: use wire service to call getRecord, passing in our studentId and array of fields.
    //          Store the result in a property named wiredStudent.
    @wire(getRecord, { recordId: '$studentId', fields })
    wiredStudent;

    get name() {
        return this._getDisplayValue(this.wiredStudent.data, FIELD_Email);
    }
      get email() {
        return this._getDisplayValue(this.wiredStudent.data, FIELD_NAME);
    }
      get phone() {
        return this._getDisplayValue(this.wiredStudent.data, FIELD_Phone);
    }
      get description() {
        return this._getDisplayValue(this.wiredStudent.data, FIELD_Description);
    }

    // TODO #5: We provided a getter for the name field.
    //          To prepare for Lab 1, create getters for the description, phone, and email fields.

    // TODO #6: Review the cardTitle getter, and the _getDisplayValue function below.
    get cardTitle() {
        let title = 'Please select a student';
        if (this.wiredStudent.data) {
            title = this.name;
        } else if (this.wiredStudent.error) {
            title = 'Something went wrong...';
        }
        return title;
    }

    _getDisplayValue(data, field) {
        return getFieldDisplayValue(data, field) ? getFieldDisplayValue(data, field) : getFieldValue(data, field);
    }

    goToRecord(){
        this[NavigationMixin.Navigate]({
            type:"standard__recordPage",
            attributes:{
                recordId:this.studentId,
                objectApiName:"Contact",
                actionName:"view"

            }
        })
    }
     
}
