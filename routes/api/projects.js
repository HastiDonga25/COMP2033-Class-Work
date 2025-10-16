// This is the Projects API router module
// Import express and create a router object
const express = require("express");
const router = express.Router();
const Project = require("../../models/project");
// Define routes
// GET /api/projects/ - Retrieve all projects
// Mongoose 8.x is now fully async/await based
router.get("/", async (req, res, next) => {
    let projects = await Project.find();
    res.status(200).json(projects);
});
// POST/api/ projects > add the provided object in the request body to the DB
router.post("/", (req, res, next) => {
   // Validate required fields
   if(!req.body.name){
    res.status(400).json({ValidataionError: 'Name is reqired friled'});
   }else if(!req.body.course){
    res.status(400).json({ValidataionError: 'Course is reqired friled'});
   }
   else{
    // valid projects
    Project.create({
        name: req.body.name,
        dueDate: req.body.dueDate,
        course: req.body.course
    }, (error, newProject) => {
        if (err) {
            console.log(err);
            res.status(500).json({ ErrorMessage: "Server threw an exception"});
         }
         else {
            res.status(200).json(newProject);
         }
        });
   }
});

// PUT/ap/Projects/:id 
router.put("/:id", (req, res, next) => {
    if(!req.body.name){
    res.status(400).json({ValidataionError: 'Name is reqired friled'});
   }else if(!req.body.course){
    res.status(400).json({ValidataionError: 'Course is reqired friled'});
   }
   else{
    Project.findOneAndUpdate({
        //filter to find project to update
        _id: req.params.id
    },{
        //update info
        name: req.body.name,
        dueDate: req.body.dueDate,
        course: req.body.course,
        status: req.body.status
    },(err,updatedProject)=>{ //callback function
        if(err){
            console.log(err);
            res.status(500).json({ ErrorMessage: "Server threw an exception"});
        }
        else{
            res.status(200).json(updatedProject);
        }

    });
   }
});

// DELETE /api/projects/:id - delete the project with the provided id
router.delete("/:id", (req, res, next) => {
    Project.removeAllListeners({
        _id: req.params.id
    },(err)=>{
        if(err){
            console.log(err);
            res.status(500).json({ ErrorMessage: "Server threw an exception"});
        }
        else{
            res.status(200).json({'Success': 'true'});
        }
    })
});
// Export the router object
module.exports = router;