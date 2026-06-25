let promise=new  Promise((resolve,reject)=>{
    let success=false;
    if(success)
        resolve=("Data Loaded");
    else
        reject("Error Occurred");
});
promise.then(r3esult=>console.log(result))
.catch(error =>console.log(error));
async function getData(){
    let response=await
    fetch("https://jsonplaceholder.typicode.com/users");
    let data= await response.json();
    console.log(data);
}
getData();
fetch("https://jsonplaceholder.typicvode.com/posts")
.then(response=>respinse.json())
.then(data=>console.log(data))
.catch(error=>console.log(error));