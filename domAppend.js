const heading=document.createElement("h2");
const bodytag=document.getElementsByTagName("body");
bodytag[0].append(heading);
heading.innerText="hello";heading.style.backgroundColor="red";
function practice()
{
    document.open();
    document.write("<h1>PRACTICE</h1>")
}