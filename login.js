let username=document.querySelector(".username")
let email=document.querySelector(".email")
let pass=document.querySelector(".pass")
let loginbtn=document.querySelector(".btn")
let getlocalUser=localStorage.getItem("username")
let getlocalPass=localStorage.getItem("password")
let getlocalEmail=localStorage.getItem("email")
loginbtn.addEventListener("click", function(e)
{
    e.preventDefault()
    if(username.value===""|| pass.value==="")
    {
        alert("enter value")
    }
    else{
        if(getlocalUser&&getlocalUser.trim()===username.value&& getlocalPass&& getlocalPass.trim()==pass.value)
{
      setTimeout(()=>{
  window.location="index.html"

    },1500)

}
else{
    alert("error")
}
    }
})