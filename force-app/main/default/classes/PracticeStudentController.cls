public with sharing class PracticeStudentController {
    
    // 1. READ: @wire ke saath call hoga (cacheable=true zaroori hai)
    @AuraEnabled(cacheable=true)
    public static List<Contact> getStudents() {
        return [
            SELECT Id, LastName, Description
            FROM Contact
            WHERE RecordType.DeveloperName = 'Technician'
            ORDER BY CreatedDate DESC
            LIMIT 10
        ];
    }

    // 2. WRITE (INSERT): Button click par Imperative call hoga
    @AuraEnabled
    public static Contact addStudent(String studentName, String course) {
        Id techRecordTypeId = Schema.SObjectType.Contact.getRecordTypeInfosByDeveloperName()
            .get('Technician')
            .getRecordTypeId();

        Contact newContact = new Contact(
            LastName = studentName,
            Description = course,
            RecordTypeId = techRecordTypeId
        );

        insert newContact;
        return newContact;
    }
}