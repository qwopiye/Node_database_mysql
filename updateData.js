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
    dataUpdate(con);  // ✅ Pass `con` to the function
  }
});

var dataUpdate = (con) => {
  var Sqlquery = "UPDATE `student_list1` SET `city`='Dhaka', `phone`='01759706104' WHERE `id`=4";  // ✅ Fix WHERE clause quotes

  con.query(Sqlquery, (err, result) => {
    if (err) {
      console.log("Data update failed");
      console.log(err);
    } else {
      console.log("Data updated successfully");
    }
  });
}
