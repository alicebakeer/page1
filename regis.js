let username=document.querySelector(".username")
let email=document.querySelector(".email")
let pass=document.querySelector(".pass")
let btn=document.querySelector(".btn")
btn.addEventListener("click",function(e)
{e.preventDefault()
if(username.valure===""||email.value===""|| pass.value==="" )
   {
    alert("please fill the data")
   }
   else{

localStorage.setItem("username",username.value)
localStorage.setItem("email",email.value)
localStorage.setItem("password",pass.value)
setTimeout(()=>{
    window.location="login.html"
})
   }
})