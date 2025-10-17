const Project = require('../models/Project');


exports.saveProject = async (req, res) => {
    try{
        const { projectId, name, files } = req.body;
        let project=await Project.findOne({ projectId });

        if(project){
            project.name = name;
            project.files=files;
            project.updatedAt=new Date();
    }else{
        project = new Project({
            projectId: projectId,
            name: name,
            files
        });
        }
        await project.save();
        res.json({ projectId: project.projectId });
    }catch(err){
        console.error("Error saving project:", err);
        res.status(500).json({ error: "Save failed" });
    }
};

exports.getProjectById=async (req,res)=>{
    try{
        const project = await Project.findOne({ projectId: req.params.id });
        if(!project) return res.status(404).json({ error: "Project not found" });
        res.json(project.toObject());
    }catch(err){
        console.error("Error retrieving project:", err);
        res.status(500).json({ error: "Retrieval failed" });
    }
};

exports.getAllProjects = async (req,res)=>{
    try{
        const projects = await Project.find({}).limit(50).select('projectId name created updatedAt');
        res.json(projects);
    }catch(err){
        console.error("Error retrieving projects:", err);
        res.status(500).json({ error: "Retrieval failed" });
    }
};