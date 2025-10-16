// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

// The current database to use.
use('ProjectTrackerAPI');

// Create a new document in the collection.
db.getCollection('projects').insertOne({
    name: "TEST",
    course: "COMP2033"
});
