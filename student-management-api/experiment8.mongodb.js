
// Select database
use('studentDB');

// Clear previous records (only for this practical)
db.students.deleteMany({});

// Insert five student records
db.students.insertMany([
    {name: "Deepanshu", age: 20},
    {name: "Divyanshu", age: 19},
    {name: "Dhananjay", age: 19},
    {name: "Aditya", age: 20},
    {name: "Bipul", age: 19}
]);

// Find students older than 20
db.students.find({age: {$gt: 20}});

// Update student's age
db.students.updateOne(
    {name: "Deepanshu"},
    {$set: {age: 21}}
);

// Delete one student
db.students.deleteOne({name: "Aditya"});

// Display final records
db.students.find();
