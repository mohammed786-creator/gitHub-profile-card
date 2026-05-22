const button = document.getElementById("followBtn");
button.addEventListener("click",function(){
    if (button.innerText === "Follow"){
        button.innerText = 'Following';
    } else {
        button.innerText = 'Follow';
    }
});