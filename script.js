document.getElementById("myForm").addEventListener("submit", function(event){

    event.preventDefault();
    
    let name=document.getElementById("name").value;
    
    let email=document.getElementById("email").value;
    
    let message=document.getElementById("message").value;
    
    let error=document.getElementById("error");
    
    let emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if(name=="" || email=="" || message==""){
    
    error.innerHTML="All fields are required.";
    
    return;
    
    }
    
    if(!emailPattern.test(email)){
    
    error.innerHTML="Invalid Email.";
    
    return;
    
    }
    
    error.style.color="green";
    
    error.innerHTML="Form Submitted Successfully!";
    
    });
    function addTask(){

        let task=document.getElementById("task").value;
        
        if(task==""){
        
        alert("Enter a task");
        
        return;
        
        }
        
        let li=document.createElement("li");
        
        li.innerHTML=task;
        
        let btn=document.createElement("button");
        
        btn.innerHTML="Delete";
        
        btn.className="delete";
        
        btn.onclick=function(){
        
        li.remove();
        
        }
        
        li.appendChild(btn);
        
        document.getElementById("list").appendChild(li);
        
        document.getElementById("task").value="";
        
        }