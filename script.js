const API = "https://YOUR_RENDER_URL.onrender.com";

// Load Members
fetch(API + "/members")
.then(res => res.json())
.then(data => {
    let list = document.getElementById("members");
    data.forEach(m => {
        list.innerHTML += `<li>${m.name} - ${m.email}</li>`;
    });
});

// Load Payments
fetch(API + "/payments")
.then(res => res.json())
.then(data => {
    let list = document.getElementById("payments");
    data.forEach(p => {
        list.innerHTML += `<li>${p.member} | ${p.month} | ₹${p.amount}</li>`;
    });
});

// Add Member
function addMember(){
    fetch(API + "/add_member",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({
            name:document.getElementById("name").value,
            email:document.getElementById("email").value
        })
    }).then(()=>alert("Member Added"));
}

// Add Payment
function addPayment(){
    fetch(API + "/add_payment",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({
            member:document.getElementById("member").value,
            month:document.getElementById("month").value,
            amount:document.getElementById("amount").value
        })
    }).then(()=>alert("Payment Added"));
}
