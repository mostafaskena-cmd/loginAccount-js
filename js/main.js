function checkData(){
    var user = document.getElementById("user").value;
    var email = document.getElementById("email").value;
    var pass = document.getElementById("pass").value;
    var confirm = document.getElementById("confirm").value;
    var result = document.getElementById("result");
    var sucessEmail=document.getElementById("sucessEmail");

    result.setAttribute("class","theme-danger alert ")

    if(user=="" && email=="" && pass=="" && confirm==""){
result.innerHTML="Enter Data"
return false;
    }else if(user.length<4 || user.length>15 ){
        result.innerHTML="enter 4-15 character in name"
        return false
    }else if (email.indexOf("@",2)==-1){
        result.innerHTML="email is not correct"
                return false
    }else if(pass.length<8){
        result.innerHTML="enter strong password"
                        return false

    }else if(confirm!=pass){
result.innerHTML="password dont match"
                return false
    }
}