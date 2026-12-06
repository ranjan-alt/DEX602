import { LightningElement , api} from 'lwc';

export default class PracticeChild extends LightningElement {
    @api student;
    
handleClick() {
    const selectEvent = new CustomEvent('selectstudent', {
        detail: this.student
    });
    this.dispatchEvent(selectEvent);
}

}