const modal = document.getElementById("login-model")

function openModal(){
    modal.style.display = "block";
}
function closeModal(){
    modal.style.display="none";
}
window.onclick= function(event){
    if(event.target == modal){
        closeModal();
    }
}
