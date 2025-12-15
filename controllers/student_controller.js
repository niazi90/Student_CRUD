const { readstudent, writestudent } = require("../models/student_model")

const getstudents=(req,res)=>{
    const students=readstudent();
    res.json(students);
};
// get studentby id
const getstudentbyid=(req,res)=>{
    const students=readstudent();
    const student=students.find((s)=>s.id===parseInt(req.params.id));
    if(!student)return res.status(404).json({message:"student not found"});
    res.json(student);
};
// create student
const createstudent=(req,res)=>{
    const students=readstudent();
    const newstudent={
        id:Date.now(),
        name:req.body.name,
        email:req.body.email,
        class:req.body.class,
        age:req.body.age,


    };
    students.push(newstudent);
    writestudent(students);
    res.status(201).json(newstudent);

};

// put update
 const updateStudent = (req, res) => {
  const students = readstudent();
  const index = students.findIndex((s) => s.id === parseInt(req.params.id));

  if (index === -1)
    return res.status(404).json({ message: "Student not found" });

  students[index] = { ...students[index], ...req.body };
  writestudent(students);

  res.json(students[index]);
};


//delete
 const deleteStudent = (req, res) => {
  const students = readstudent();
  const filtered = students.filter((s) => s.id !== parseInt(req.params.id));

  if (filtered.length === students.length)
    return res.status(404).json({ message: "Student not found" });

  writestudent(filtered);

  res.json({ message: "Student deleted successfully" });
};


module.exports={getstudents,getstudentbyid,createstudent,updateStudent,deleteStudent}