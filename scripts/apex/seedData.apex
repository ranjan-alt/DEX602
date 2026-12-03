Id techRecordTypeId = Schema.SObjectType.Contact.getRecordTypeInfosByDeveloperName()
    .get('Technician')
    .getRecordTypeId();

List<Contact> students = new List<Contact>{
    new Contact(FirstName='Rad', LastName='Kiprop', Email='rad@example.com', Phone='9876543210', RecordTypeId=techRecordTypeId),
    new Contact(FirstName='Stuart', LastName='Taylor', Email='stuart@example.com', Phone='9876543211', RecordTypeId=techRecordTypeId),
    new Contact(FirstName='Andres', LastName='Perez', Email='andres@example.com', Phone='9876543212', RecordTypeId=techRecordTypeId),
    new Contact(FirstName='Rahul', LastName='Sharma', Email='rahul@example.com', Phone='9876543213', RecordTypeId=techRecordTypeId),
    new Contact(FirstName='Amit', LastName='Verma', Email='amit@example.com', Phone='9876543214', RecordTypeId=techRecordTypeId),
    new Contact(FirstName='Simon', LastName='Lee', Email='simon@example.com', Phone='9876543215', RecordTypeId=techRecordTypeId)
};

insert students;
System.debug('6 Technician students inserted successfully!');
