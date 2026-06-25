localStorage.setItem("name","Jeet");
var name1=localStorage.getItem("name");
console.log(name1);
localStorage.removeItem("name");
var user={name:"Jeet",age:40};
localStorage.setItem("user",JSON.stringify(user));
console.log(data.name,data.age);