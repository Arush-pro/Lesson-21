var str = "AmAzInG";
document.write(str.toUpperCase());
document.write("<br>");
document.write(str.toLowerCase());
document.write("<br>");
document.write(str.startswith('i'));
document.write("<br>");
// Test Method -> returns True or False
var str1 = "I learnt about methods";
var patt = new RegExp("about");
var res = patt.test(str);
document.write(res);