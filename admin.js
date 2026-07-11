/* =========================================
   NINJA GAMING ADMIN PANEL JS
   PART 1/2
========================================= */


/* ===============================
   ADMIN LOGIN
================================ */

const ADMIN_EMAIL = "admin@ninjagaming.com";
const ADMIN_PASSWORD = "123456";


const loginForm =
document.getElementById("admin-login-form");


if(loginForm){

loginForm.addEventListener("submit",function(e){

e.preventDefault();


const email =
document.getElementById("admin-email").value;


const password =
document.getElementById("admin-password").value;


const msg =
document.getElementById("admin-login-message");



if(email === ADMIN_EMAIL && password === ADMIN_PASSWORD){


localStorage.setItem(
"ninjaAdminLogin",
"true"
);



msg.style.color="#00e676";
msg.innerHTML="Login Successful";



setTimeout(()=>{

window.location.reload();

},800);



}

else{


msg.style.color="#ff3b3b";
msg.innerHTML="Wrong Email or Password";


}



});


}




/* ===============================
   CHECK LOGIN
================================ */


function checkLogin(){


const dashboard =
document.getElementById("admin-dashboard");


const login =
document.getElementById("admin-login-section");



if(localStorage.getItem("ninjaAdminLogin")==="true"){


if(login)
login.style.display="none";


if(dashboard)
dashboard.classList.remove("hidden");


}

else{


if(dashboard)
dashboard.classList.add("hidden");


}



}


checkLogin();






/* ===============================
   LOGOUT
================================ */


const logout =
document.getElementById("admin-logout-btn");



if(logout){


logout.onclick=function(){


localStorage.removeItem(
"ninjaAdminLogin"
);


window.location.reload();


};


}






/* ===============================
   SIDEBAR MENU
================================ */


const menu =
document.getElementById(
"sidebar-menu-btn"
);


const sidebar =
document.getElementById(
"admin-sidebar"
);



if(menu){


menu.onclick=function(){


sidebar.classList.toggle(
"active"
);


};


}







/* ===============================
   PAGE SWITCH
================================ */


const navButtons =
document.querySelectorAll(
".nav-btn"
);


const pages =
document.querySelectorAll(
".admin-page"
);



navButtons.forEach(btn=>{


btn.onclick=function(){


let target =
btn.dataset.section;



pages.forEach(page=>{

page.classList.remove(
"active-section"
);


});



let section =
document.getElementById(
target
);



if(section){

section.classList.add(
"active-section"
);

}



navButtons.forEach(b=>{

b.classList.remove(
"active"
);

});


btn.classList.add(
"active"
);



};



});







/* ===============================
   TOURNAMENT CREATE
================================ */


const tournamentForm =
document.getElementById(
"create-tournament-form"
);



if(tournamentForm){


tournamentForm.addEventListener(
"submit",
function(e){


e.preventDefault();



let tournament={


name:
document.getElementById(
"tournament-name"
).value,


mode:
document.getElementById(
"tournament-mode"
).value,


date:
document.getElementById(
"tournament-date"
).value,


time:
document.getElementById(
"tournament-time"
).value,


slots:
document.getElementById(
"tournament-slots"
).value,


entry:
document.getElementById(
"tournament-entry"
).value,


prize:
document.getElementById(
"tournament-prize"
).value,


status:
document.getElementById(
"tournament-status"
).value,


description:
document.getElementById(
"tournament-description"
).value


};




let tournaments =
JSON.parse(
localStorage.getItem("tournaments")
)||[];




tournaments.push(
tournament
);



localStorage.setItem(
"tournaments",
JSON.stringify(tournaments)
);



alert(
"Tournament Created"
);



tournamentForm.reset();


loadTournaments();


updateDashboard();



});


}







/* ===============================
   LOAD TOURNAMENT
================================ */


function loadTournaments(){


const box =
document.getElementById(
"admin-tournament-list"
);



if(!box)return;



let tournaments =
JSON.parse(
localStorage.getItem("tournaments")
)||[];




box.innerHTML="";



if(tournaments.length===0){


box.innerHTML=
`
<p class="empty-data">
No tournaments found.
</p>
`;

return;


}



tournaments.forEach((t,index)=>{


box.innerHTML +=

`
<div class="admin-data-card">


<h3>${t.name}</h3>


<p>
Mode: ${t.mode}
</p>


<p>
Date: ${t.date}
</p>


<p>
Time: ${t.time}
</p>


<p>
Slots: ${t.slots}
</p>


<p>
Prize: ${t.prize}
</p>


<p>
Status: ${t.status}
</p>


<button
class="delete-btn"
onclick="deleteTournament(${index})">

Delete

</button>


</div>
`;


});


}





function deleteTournament(index){


let tournaments =
JSON.parse(
localStorage.getItem("tournaments")
)||[];



tournaments.splice(
index,
1
);



localStorage.setItem(
"tournaments",
JSON.stringify(tournaments)
);



loadTournaments();

updateDashboard();



}






/* ===============================
   ROOM MANAGEMENT
================================ */


const roomForm =
document.getElementById(
"room-form"
);



if(roomForm){


roomForm.addEventListener(
"submit",
function(e){


e.preventDefault();



let room={


tournament:
document.getElementById(
"room-tournament"
).value,


id:
document.getElementById(
"admin-room-id"
).value,


password:
document.getElementById(
"admin-room-password"
).value,


time:
document.getElementById(
"room-match-time"
).value,


map:
document.getElementById(
"room-map"
).value



};



localStorage.setItem(
"roomDetails",
JSON.stringify(room)
);



let msg =
document.getElementById(
"room-message"
);



if(msg){

msg.style.color="#00e676";
msg.innerHTML=
"Room Details Saved";

}



roomForm.reset();



});


}






/* ===============================
   DASHBOARD UPDATE
================================ */


function updateDashboard(){


let tournaments =
JSON.parse(
localStorage.getItem("tournaments")
)||[];



let players =
JSON.parse(
localStorage.getItem("players")
)||[];




let t =
document.getElementById(
"admin-total-tournaments"
);



let p =
document.getElementById(
"admin-total-players"
);



if(t)
t.innerHTML =
tournaments.length;



if(p)
p.innerHTML =
players.length;



}




loadTournaments();

updateDashboard();
/* =========================================
   NINJA GAMING ADMIN PANEL JS
   PART 2/2
========================================= */


/* ===============================
   PLAYER REGISTRATION
================================ */


function loadPlayers(){

const box =
document.getElementById(
"registration-list"
);


if(!box) return;


let players =
JSON.parse(
localStorage.getItem("players")
)||[];


box.innerHTML="";


if(players.length===0){

box.innerHTML=
`
<p class="empty-data">
No registrations found.
</p>
`;

return;

}



players.forEach((player,index)=>{


box.innerHTML +=

`
<div class="admin-data-card">

<h3>${player.name || "Player"}</h3>

<p>
UID: ${player.uid || "N/A"}
</p>

<p>
Status: ${player.status || "PENDING"}
</p>


<div class="action-buttons">

<button
class="approve-btn"
onclick="approvePlayer(${index})">

Approve

</button>


<button
class="reject-btn"
onclick="rejectPlayer(${index})">

Reject

</button>


</div>


</div>
`;



});


}



function approvePlayer(index){


let players =
JSON.parse(
localStorage.getItem("players")
)||[];


players[index].status="APPROVED";


localStorage.setItem(
"players",
JSON.stringify(players)
);


loadPlayers();

updateDashboard();


}



function rejectPlayer(index){


let players =
JSON.parse(
localStorage.getItem("players")
)||[];


players[index].status="REJECTED";


localStorage.setItem(
"players",
JSON.stringify(players)
);


loadPlayers();

updateDashboard();


}



loadPlayers();







/* ===============================
   LEADERBOARD
================================ */


const leaderboardForm =
document.getElementById(
"leaderboard-form"
);



if(leaderboardForm){


leaderboardForm.addEventListener(
"submit",
function(e){


e.preventDefault();



let data={


name:
document.getElementById(
"leaderboard-name"
).value,


matches:
document.getElementById(
"leaderboard-matches"
).value,


kills:
document.getElementById(
"leaderboard-kills"
).value,


booyah:
document.getElementById(
"leaderboard-booyah"
).value,


points:
document.getElementById(
"leaderboard-points"
).value



};



let list =
JSON.parse(
localStorage.getItem("leaderboard")
)||[];



list.push(data);



localStorage.setItem(
"leaderboard",
JSON.stringify(list)
);



leaderboardForm.reset();


loadLeaderboard();



});


}






function loadLeaderboard(){


let body =
document.getElementById(
"admin-leaderboard-body"
);


if(!body)return;


let list =
JSON.parse(
localStorage.getItem("leaderboard")
)||[];



body.innerHTML="";



list.forEach((item,index)=>{


body.innerHTML +=

`
<tr>

<td>${index+1}</td>

<td>${item.name}</td>

<td>${item.matches}</td>

<td>${item.kills}</td>

<td>${item.booyah}</td>

<td>${item.points}</td>

<td>

<button
class="delete-btn"
onclick="deleteLeaderboard(${index})">

Delete

</button>

</td>


</tr>
`;



});


}



function deleteLeaderboard(index){


let list =
JSON.parse(
localStorage.getItem("leaderboard")
)||[];


list.splice(index,1);


localStorage.setItem(
"leaderboard",
JSON.stringify(list)
);


loadLeaderboard();


}



loadLeaderboard();







/* ===============================
   WINNER
================================ */


const winnerForm =
document.getElementById(
"winner-form"
);



if(winnerForm){


winnerForm.addEventListener(
"submit",
function(e){


e.preventDefault();


let winner={


name:
document.getElementById(
"winner-name"
).value,


tournament:
document.getElementById(
"winner-tournament"
).value,


prize:
document.getElementById(
"winner-prize"
).value



};



let winners =
JSON.parse(
localStorage.getItem("winners")
)||[];



winners.push(winner);



localStorage.setItem(
"winners",
JSON.stringify(winners)
);



winnerForm.reset();


loadWinners();



});


}







function loadWinners(){


let box =
document.getElementById(
"admin-winner-list"
);



if(!box)return;


let winners =
JSON.parse(
localStorage.getItem("winners")
)||[];



box.innerHTML="";



winners.forEach((w,index)=>{


box.innerHTML +=

`
<div class="admin-data-card">

<h3>
🥇 ${w.name}
</h3>

<p>
Tournament: ${w.tournament}
</p>

<p>
Prize: ${w.prize}
</p>


<button
class="delete-btn"
onclick="deleteWinner(${index})">

Delete

</button>


</div>
`;



});


}




function deleteWinner(index){


let winners =
JSON.parse(
localStorage.getItem("winners")
)||[];


winners.splice(index,1);



localStorage.setItem(
"winners",
JSON.stringify(winners)
);


loadWinners();


}



loadWinners();







/* ===============================
   MATCH SCHEDULE
================================ */


const matchForm =
document.getElementById(
"match-form"
);



if(matchForm){


matchForm.addEventListener(
"submit",
function(e){


e.preventDefault();



let match={


name:
document.getElementById(
"match-name"
).value,


date:
document.getElementById(
"match-date"
).value,


time:
document.getElementById(
"match-time"
).value,


mode:
document.getElementById(
"match-mode"
).value



};



let matches =
JSON.parse(
localStorage.getItem("matches")
)||[];



matches.push(match);



localStorage.setItem(
"matches",
JSON.stringify(matches)
);



matchForm.reset();


loadMatches();



});


}





function loadMatches(){


let box =
document.getElementById(
"admin-match-list"
);



if(!box)return;



let matches =
JSON.parse(
localStorage.getItem("matches")
)||[];


box.innerHTML="";



matches.forEach((m,index)=>{


box.innerHTML +=

`
<div class="admin-data-card">


<h3>
${m.name}
</h3>


<p>
Date: ${m.date}
</p>


<p>
Time: ${m.time}
</p>


<p>
Mode: ${m.mode}
</p>


<button
class="delete-btn"
onclick="deleteMatch(${index})">

Delete

</button>


</div>
`;



});


}





function deleteMatch(index){


let matches =
JSON.parse(
localStorage.getItem("matches")
)||[];



matches.splice(index,1);



localStorage.setItem(
"matches",
JSON.stringify(matches)
);



loadMatches();


}



loadMatches();







/* ===============================
   ANNOUNCEMENT
================================ */


const announcementForm =
document.getElementById(
"announcement-form"
);



if(announcementForm){


announcementForm.addEventListener(
"submit",
function(e){


e.preventDefault();



let text =
document.getElementById(
"admin-announcement"
).value;



localStorage.setItem(
"announcement",
text
);



let msg =
document.getElementById(
"announcement-message"
);



if(msg){

msg.style.color="#00e676";
msg.innerHTML=
"Announcement Published";

}



announcementForm.reset();



});


}







/* ===============================
   SUPPORT TICKET
================================ */


function loadSupport(){


let box =
document.getElementById(
"support-ticket-list"
);



if(!box)return;



let tickets =
JSON.parse(
localStorage.getItem("tickets")
)||[];



box.innerHTML="";



if(tickets.length===0){


box.innerHTML=

`
<p class="empty-data">
No support tickets.
</p>
`;

return;


}



tickets.forEach(ticket=>{


box.innerHTML +=

`
<div class="admin-data-card">

<h3>
${ticket.subject || "Support"}
</h3>

<p>
${ticket.message || ""}
</p>

</div>
`;



});


}



loadSupport();