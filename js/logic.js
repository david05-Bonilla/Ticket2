function withDrawal() {
    let balance = Number(document.getElementById("finalbalance").value);
    let withdrawal = Number(document.getElementById("withdrawal").value);

    if(balance < 0){
        document.getElementById("withDrawal").textContent = "blocked"

    }else if(withdrawal > balance){
        document.getElementById("withDrawal").textContent = "Deny"
    }
        
    if(withdrawal < 0){
        document.getElementById("withDrawal").textContent = "blocked"

    }else{
        document.getElementById("withDrawal").textContent = "Approved"
    }
}
