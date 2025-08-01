var mysql = require('mysql');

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
    dataInsert(con);


});

 var dataInsert=(con)=>{
   var Sqlquery="INSERT INTO `student_list1` (`name`, `roll`, `class`, `city`, `phone`) VALUES ?;"

   const values=[
    ['Momana', '165', 'Bsc In Cse', 'Rajshahi', '01613727092'],
    ['Rakib', '166', 'Bsc In Cse', 'Dhaka', '01711111111'],
    ['Sumaiya', '167', 'Bsc In EEE', 'Khulna', '01822222222'],
    ['Tanvir', '168', 'Bsc In CSE', 'Barisal', '01933333333']
   ];
   con.query(Sqlquery,[values],(err)=>{
      if(err){
         console.log("data insert Fail");
          console.log(err); 
     }
    else{
        console.log(" Data insert Sucessfully");
   }
    })
}
