var mysql = require('mysql');

var con = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "school"
});

con.connect((err) => {
  if (err) {
    console.log("Connection failed");
    console.log(err);
  } else {
    console.log("Connection successful");
    dataUpdate(con);  
  }
});

var dataUpdate = (con) => {
  var Sqlquery = "SELECT * FROM `student_list1`";  

  con.query(Sqlquery, (err, result) => {
    if (err) {
      console.log("Data Select failed");
      console.log(err);
    } else {
      console.log(result);
    }
  });
}
