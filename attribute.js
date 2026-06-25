const element=document.getElementById("myH1");
let text=element.getAttribute("class");
document.getElementById("demo").innerHTML=text;
//setAttribute
function myFunction()
{
    document.getElementById("myH1").setAttribute("class","democlass");
    alert("Attribute added successfully");
}