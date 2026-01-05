//===================================================================CHAPTER 6 TO CHAPTER 9=================================================================

//QNO # 01
document.write("-----------------------------------------------------QNO # 01------------------------------------<br>")
var a = 10;
document.write("Result: <br>")
document.write("The value of a is: " + a + "<br>");
document.write(".............................<br><br>")
document.write("The value of ++a is: " + (++a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");
document.write("The value of a++ is: " + (a++) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");
document.write("The value of --a is: " + (--a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");
document.write("The value of a-- is: " + (a--) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

//QNO # 02
document.write("-----------------------------------------------------QNO # 02------------------------------------<br>")
var a = 2;
var b = 1;
var result;
result = --a - --b + ++b + b--;
document.write("a = " + a + "<br>");
document.write("b = " + b + "<br>");
document.write("result = " + result + "<br><br>");

//QNO # 03
document.write("-----------------------------------------------------QNO # 03------------------------------------<br>")
var name = prompt("Enter your name:");
document.write("My name is" + " " + name + "<br>")
alert("Welcome " + name);

//QNO # 04
document.write("-----------------------------------------------------QNO # 04------------------------------------<br>")
var num = prompt("Enter a number for table:", 5);
document.write("<h3>Multiplication Table of " + num + "</h3>");
for (var i = 1; i <= 10; i++) {
    document.write(num + " x " + i + " = " + (num * i) + "<br>");
}

//QNO # 05
document.write("-----------------------------------------------------QNO # 05------------------------------------<br>")
document.write("<br>")
var sub1 = prompt("Enter first subject name:");
var sub2 = prompt("Enter second subject name:");
var sub3 = prompt("Enter third subject name:");
var totalMarks = 100;
var marks1 = +prompt("Enter obtained marks of " + sub1);
var marks2 = +prompt("Enter obtained marks of " + sub2);
var marks3 = +prompt("Enter obtained marks of " + sub3);
var totalObtained = marks1 + marks2 + marks3;
var percentage = (totalObtained / 300) * 100;
document.write("<table border='1' cellpadding='8'>");
document.write("<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th><th>Percentage</th></tr>");
document.write("<tr><td>" + sub1 + "</td><td>100</td><td>" + marks1 + "</td><td>" + (marks1) + "%</td></tr>");
document.write("<tr><td>" + sub2 + "</td><td>100</td><td>" + marks2 + "</td><td>" + (marks2) + "%</td></tr>");
document.write("<tr><td>" + sub3 + "</td><td>100</td><td>" + marks3 + "</td><td>" + (marks3) + "%</td></tr>");
document.write("<tr><th></th><th>300</th><th>" + totalObtained + "</th><th>" + percentage.toFixed(2) + "%</th></tr>");
document.write("</table>");


