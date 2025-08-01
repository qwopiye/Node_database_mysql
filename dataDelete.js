cvar mysql = require('mysql');

var con = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database:"school"
});

con.connect((err)=> {
  if (err)
  console.log("Connection fail");
  
 else
    console.log("connection sucessfull");
  
    DataDelete(con);

});


 const DataDelete=(con)=>{
  var Sqlquery="DELETE FROM `student_list1` WHERE name='Momana'";
   con.query(Sqlquery,(err)=>{
    if(err){
         console.log("data Delete Fail");
         console.log(err); 
     }
    else{
        console.log(" Data Delete Sucessfully");
    }
    
    })
 };
