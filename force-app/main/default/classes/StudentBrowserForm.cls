public with sharing class StudentBrowserForm {

    @AuraEnabled(cacheable=true)
    public static List<User> getInstructors() {
        return [
            SELECT Id, Name
            FROM User
            WHERE IsActive = true AND UserType = 'Standard'
            ORDER BY Name
        ];
    }

    @AuraEnabled(cacheable=true)
    public static List<Contact> getDeliveryByInstructor(String instructorId) {
        if (String.isEmpty(instructorId)) {
            return new List<Contact>();
        } else {
            return [
                SELECT Id, Name, Email, Phone
                FROM Contact
                WHERE OwnerId = :instructorId
                ORDER BY Name
            ];
        }
    }
}
