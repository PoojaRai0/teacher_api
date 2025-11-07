let express=require("express");
let app=express();
app.use(express.json());

let teacherList=[
        {name:"pooja",email:"pujakumarirai109@gmail.com",age:19,num:"987777765"},
        {name:"hena",email:"hena@gmail.com",age:49,num:"9876456789"},
        {name:"amrit",email:"amrit@gmail.com",age:29,num:"9876456789"},
        {name:"nagma",email:"nagma@gmail.com",age:29,num:"9876789098"},
        {name:"laddu",email:"laddu@gmail.com",age:23,num:"987777765"},      
];

app.get("/teacher",(request,response)=>{
        response.status(200).json(teacherList);
});

app.post("/teacher",(request,response)=>{
        const {name,email,age,num}=request.body;
        const teacher={
                idKey:teacherList.length+1,
                nameKey:name,
                emailKey:email,
                ageKey:age,
                numKey:num
        }
        teacherList.push(teacher);
        if(error) throw new Error("error");
        
        response.status(201).json({
                message:"inserted successfully",
                teacher:teacher
        });
        
        });

app.put("/teacher/:id",(request,response)=>{

        let name=request.body.name
        let email=request.body.email
        let age=request.body.age
        let num=request.body.num

        let index=teacherList.findIndex((t)=>t.idKey==id)
        
        let updateTeacher={nameKey:name,emailKey:email,ageKey:age,numKey:num}
      
        if(index!==-1){
        return response.status(404).json({message:"no teacher"})
        }
        teacherList[index]=updateTeacher

        response.status(200).json({
                message:"successfully updated",
                updateTeacher
        })

});


// app.delete("/teacher/:id",(request,response)=>{
// let id = request.params.id
// let index=teacherList.findIndex((t)=>t.idKey==id)
// if(index!==-1){
//         return response.status(404).json( { message:"deleted"} )}
  
// })
// teacherList.splice(index,1);

// response.status(200).json({message:"deleted",
//         remaining :teacherList
// });



  app.listen(5000,()=>{
                console.log("my app is running");
         })