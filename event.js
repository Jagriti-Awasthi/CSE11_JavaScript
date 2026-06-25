function onClick(){
    console.log("clicked");
}
function onMouseOver()
{
    console.log("on mouse over");
}
function onMouseOut()
{
 console.log("on mouse out");
}
function onMouseDown()
{
    console.log("on mouse down");
}
function onMouseUp()
{
    console.log("on mouse up");
}
function onMouseMove()
{
    console.log("on mouse move");
    
}
const x=document.querySelector('input');
x.addEventListener('focus',onhandlefocus);
x.addEventListener('blur',onhandblur);
function onhandlefocus(){
    x.style.background="red";
}
function onhandleblur()
{
    x.style.background="yellow";
}