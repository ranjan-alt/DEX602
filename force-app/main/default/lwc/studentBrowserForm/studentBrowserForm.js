import { LightningElement, wire } from 'lwc';
// import you methiods from apex classs
import getInstructors from '@salesforce/apex/StudentBrowserForm.getInstructors'
import getDeliveryByInstructor from '@salesforce/apex/StudentBrowserForm.getDeliveryByInstructor'

export default class StudentBrowserForm extends LightningElement {
    // declare the properties the one which we are binding in html
    selectedInstructorId;
    instructors;
    selectedDeliveryId;


    @wire(getInstructors) wired_getInstructors({ error, data }) {
        this.instructors = [];
        if (data) {
            this.instructors.push({
                value: '',
                label: 'Select an instructor'
            });
            data.forEach((instructor) => {
                this.instructors.push({
                    value: instructor.Id,
                    label: instructor.Name
                });
            });
        } else if (error) {
            this.error = error;
        }
    }

    onInstructorChange(event){
        this.selectedDeliveryId=""
        this.selectedInstructorId=event.target.value;
        console.log("selected instructorId iS", this.selectedInstructorId)
    }

    @wire(getDeliveryByInstructor, { instructorId: '$selectedInstructorId' })
    wired_getDeliveriesByInstructor({ error, data }) {
        this.deliveries = [];
        if (data) {
            if (data.length) {
                this.deliveries = data.map((delivery) => ({
                    value: delivery.Id,
                    label: `${delivery.Name} - ${delivery.Email || ''} (${delivery.Phone || 'No Phone'})`
                }));
            }
            this.deliveries.unshift({
                value: '',
                label: 'Any Delivery'
            });
        } else if (error) {
            this.error = error;
        }
    }
createNewDelivery() {
    this[NavigationMixin.Navigate]({
        type: 'standard__objectPage',
        attributes: {
            actionName: 'new',
            objectApiName: 'Course_Delivery__c'
        },
        state: {
            defaultFieldValues: encodeDefaultFieldValues({ Instructor__c: this.selectedInstructorId })
        }
    });
}


}