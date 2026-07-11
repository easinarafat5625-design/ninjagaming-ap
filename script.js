/* =========================================
   NINJA GAMING - PLAYER SIDE JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =========================
       ELEMENTS
    ========================= */

    const navbar = document.getElementById("navbar");
    const menuBtn = document.getElementById("menu-btn");

    const loginBtn = document.getElementById("login-btn");
    const authModal = document.getElementById("auth-modal");
    const closeAuth = document.getElementById("close-auth");

    const signupBtn = document.getElementById("signup-btn");
    const signinBtn = document.getElementById("signin-btn");
    const logoutBtn = document.getElementById("logout-btn");

    const authEmail = document.getElementById("auth-email");
    const authPassword = document.getElementById("auth-password");
    const authMessage = document.getElementById("auth-message");

    const joinBtn = document.getElementById("join-btn");
    const dashboardBtn = document.getElementById("dashboard-btn");

    const registrationForm =
        document.getElementById("registration-form");

    const registrationMessage =
        document.getElementById("registration-message");

    const gameMode =
        document.getElementById("game-mode");

    const teamMembers =
        document.getElementById("team-members");

    const teamName =
        document.getElementById("team-name");

    const resultForm =
        document.getElementById("result-form");

    const resultScreenshot =
        document.getElementById("result-screenshot");

    const screenshotPreviewBox =
        document.getElementById("screenshot-preview-box");

    const screenshotPreview =
        document.getElementById("screenshot-preview");

    const resultUploadStatus =
        document.getElementById("result-upload-status");

    const contactForm =
        document.getElementById("contact-form");

    const supportStatus =
        document.getElementById("support-status");

    const adminLoginBtn =
        document.getElementById("admin-login-btn");


    /* =========================
       MOBILE MENU
    ========================= */

    if (menuBtn && navbar) {

        menuBtn.addEventListener("click", () => {

            navbar.classList.toggle("active");

        });


        document.querySelectorAll(".navbar a")
            .forEach(link => {

                link.addEventListener("click", () => {

                    navbar.classList.remove("active");

                });

            });

    }


    /* =========================
       AUTH MODAL
    ========================= */

    function openAuthModal() {

        if (authModal) {

            authModal.classList.remove("hidden");

        }

    }


    function closeAuthModal() {

        if (authModal) {

            authModal.classList.add("hidden");

        }

    }


    if (loginBtn) {

        loginBtn.addEventListener(
            "click",
            openAuthModal
        );

    }


    if (closeAuth) {

        closeAuth.addEventListener(
            "click",
            closeAuthModal
        );

    }


    if (authModal) {

        authModal.addEventListener(
            "click",
            event => {

                if (event.target === authModal) {

                    closeAuthModal();

                }

            }
        );

    }


    /* =========================
       DEMO USER SYSTEM
       Firebase will replace this
    ========================= */

    let currentUser = JSON.parse(
        localStorage.getItem("ninjaCurrentUser")
    ) || null;


    function updateAuthUI() {

        if (currentUser) {

            loginBtn.textContent =
                currentUser.email;

            signupBtn.classList.add("hidden");
            signinBtn.classList.add("hidden");
            logoutBtn.classList.remove("hidden");

            authEmail.value =
                currentUser.email;

            authEmail.disabled = true;
            authPassword.classList.add("hidden");

        } else {

            loginBtn.textContent = "Login";

            signupBtn.classList.remove("hidden");
            signinBtn.classList.remove("hidden");
            logoutBtn.classList.add("hidden");

            authEmail.disabled = false;
            authPassword.classList.remove("hidden");

        }

    }


    updateAuthUI();


    /* =========================
       CREATE ACCOUNT
    ========================= */

    if (signupBtn) {

        signupBtn.addEventListener(
            "click",
            () => {

                const email =
                    authEmail.value.trim();

                const password =
                    authPassword.value.trim();


                if (!email || !password) {

                    showAuthMessage(
                        "Please enter email and password.",
                        false
                    );

                    return;

                }


                if (password.length < 6) {

                    showAuthMessage(
                        "Password must be at least 6 characters.",
                        false
                    );

                    return;

                }


                const users = JSON.parse(
                    localStorage.getItem("ninjaUsers")
                ) || [];


                const userExists =
                    users.some(
                        user => user.email === email
                    );


                if (userExists) {

                    showAuthMessage(
                        "Account already exists.",
                        false
                    );

                    return;

                }


                users.push({

                    email: email,
                    password: password

                });


                localStorage.setItem(
                    "ninjaUsers",
                    JSON.stringify(users)
                );


                showAuthMessage(
                    "Account created successfully. You can now login.",
                    true
                );

            }
        );

    }


    /* =========================
       LOGIN
    ========================= */

    if (signinBtn) {

        signinBtn.addEventListener(
            "click",
            () => {

                const email =
                    authEmail.value.trim();

                const password =
                    authPassword.value.trim();


                const users = JSON.parse(
                    localStorage.getItem("ninjaUsers")
                ) || [];


                const foundUser =
                    users.find(

                        user =>
                            user.email === email &&
                            user.password === password

                    );


                if (!foundUser) {

                    showAuthMessage(
                        "Invalid email or password.",
                        false
                    );

                    return;

                }


                currentUser = {

                    email: foundUser.email

                };


                localStorage.setItem(
                    "ninjaCurrentUser",
                    JSON.stringify(currentUser)
                );


                showAuthMessage(
                    "Login successful!",
                    true
                );


                updateAuthUI();


                setTimeout(() => {

                    closeAuthModal();

                }, 800);

            }
        );

    }


    /* =========================
       LOGOUT
    ========================= */

    if (logoutBtn) {

        logoutBtn.addEventListener(
            "click",
            () => {

                currentUser = null;

                localStorage.removeItem(
                    "ninjaCurrentUser"
                );


                updateAuthUI();


                showAuthMessage(
                    "Logged out successfully.",
                    true
                );

            }
        );

    }


    function showAuthMessage(
        message,
        success
    ) {

        if (!authMessage) return;

        authMessage.textContent = message;

        authMessage.style.color =
            success
                ? "#45f3ff"
                : "#ff4d6d";

    }


    /* =========================
       HERO BUTTONS
    ========================= */

    if (joinBtn) {

        joinBtn.addEventListener(
            "click",
            () => {

                document
                    .getElementById("tournaments")
                    ?.scrollIntoView({

                        behavior: "smooth"

                    });

            }
        );

    }


    if (dashboardBtn) {

        dashboardBtn.addEventListener(
            "click",
            () => {

                document
                    .getElementById("user-dashboard")
                    ?.scrollIntoView({

                        behavior: "smooth"

                    });

            }
        );

    }


    /* =========================
       REGISTER BUTTONS
    ========================= */

    document
        .querySelectorAll(".register-btn")
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    const tournamentId =
                        button.dataset.tournamentId;

                    const tournamentName =
                        button.dataset.tournamentName;


                    const select =
                        document.getElementById(
                            "tournament-select"
                        );


                    if (select) {

                        select.value =
                            tournamentId;

                    }


                    document
                        .getElementById("registration")
                        ?.scrollIntoView({

                            behavior: "smooth"

                        });


                    registrationMessage.textContent =
                        "Selected: " +
                        tournamentName;

                }
            );

        });


    /* =========================
       GAME MODE TEAM FIELDS
    ========================= */

    function updateTeamFields() {

        if (!gameMode || !teamMembers) return;


        const mode =
            gameMode.value;


        const member2IGN =
            document.getElementById(
                "member-2-ign"
            );

        const member2UID =
            document.getElementById(
                "member-2-uid"
            );

        const member3IGN =
            document.getElementById(
                "member-3-ign"
            );

        const member3UID =
            document.getElementById(
                "member-3-uid"
            );

        const member4IGN =
            document.getElementById(
                "member-4-ign"
            );

        const member4UID =
            document.getElementById(
                "member-4-uid"
            );


        if (mode === "solo") {

            teamMembers.classList.add("hidden");

            teamName.required = false;

        }


        else if (mode === "duo") {

            teamMembers.classList.remove("hidden");

            teamName.required = true;

            setMemberVisibility(
                member2IGN,
                member2UID,
                true
            );

            setMemberVisibility(
                member3IGN,
                member3UID,
                false
            );

            setMemberVisibility(
                member4IGN,
                member4UID,
                false
            );

        }


        else if (
            mode === "squad" ||
            mode === "clash-squad"
        ) {

            teamMembers.classList.remove("hidden");

            teamName.required = true;

            setMemberVisibility(
                member2IGN,
                member2UID,
                true
            );

            setMemberVisibility(
                member3IGN,
                member3UID,
                true
            );

            setMemberVisibility(
                member4IGN,
                member4UID,
                true
            );

        }


        else {

            teamMembers.classList.add("hidden");

            teamName.required = false;

        }

    }


    function setMemberVisibility(
        ign,
        uid,
        visible
    ) {

        if (!ign || !uid) return;


        const member =
            ign.closest(".member");


        if (visible) {

            member.style.display = "grid";

            ign.required = true;
            uid.required = true;

        } else {

            member.style.display = "none";

            ign.required = false;
            uid.required = false;

            ign.value = "";
            uid.value = "";

        }

    }


    if (gameMode) {

        gameMode.addEventListener(
            "change",
            updateTeamFields
        );

        updateTeamFields();

    }


    /* =========================
       TOURNAMENT REGISTRATION
    ========================= */

    if (registrationForm) {

        registrationForm.addEventListener(
            "submit",
            event => {

                event.preventDefault();


                if (!currentUser) {

                    registrationMessage.textContent =
                        "Please login before registering.";

                    registrationMessage.style.color =
                        "#ff4d6d";

                    openAuthModal();

                    return;

                }


                const tournamentSelect =
                    document.getElementById(
                        "tournament-select"
                    );


                const tournamentName =
                    tournamentSelect.options[
                        tournamentSelect.selectedIndex
                    ].text;


                const registration = {

                    id:
                        "REG-" + Date.now(),

                    userEmail:
                        currentUser.email,

                    tournamentId:
                        tournamentSelect.value,

                    tournamentName:
                        tournamentName,

                    fullName:
                        document
                            .getElementById(
                                "player-name"
                            )
                            .value
                            .trim(),

                    ign:
                        document
                            .getElementById(
                                "ff-ign"
                            )
                            .value
                            .trim(),

                    uid:
                        document
                            .getElementById(
                                "ff-uid"
                            )
                            .value
                            .trim(),

                    gameMode:
                        gameMode.value,

                    teamName:
                        teamName.value.trim(),

                    members: [

                        getMemberData(2),

                        getMemberData(3),

                        getMemberData(4)

                    ].filter(
                        member =>
                            member.ign &&
                            member.uid
                    ),

                    status: "Pending",

                    createdAt:
                        new Date()
                            .toISOString()

                };


                const registrations =
                    JSON.parse(

                        localStorage.getItem(
                            "ninjaRegistrations"
                        )

                    ) || [];


                registrations.push(
                    registration
                );


                localStorage.setItem(

                    "ninjaRegistrations",

                    JSON.stringify(
                        registrations
                    )

                );


                localStorage.setItem(

                    "ninjaMyRegistration",

                    JSON.stringify(
                        registration
                    )

                );


                registrationMessage.textContent =
                    "Registration submitted successfully! Waiting for admin approval.";

                registrationMessage.style.color =
                    "#45f3ff";


                updateDashboard(
                    registration
                );


                registrationForm.reset();

                updateTeamFields();

            }
        );

    }


    function getMemberData(number) {

        return {

            ign:
                document
                    .getElementById(
                        `member-${number}-ign`
                    )
                    ?.value
                    .trim() || "",

            uid:
                document
                    .getElementById(
                        `member-${number}-uid`
                    )
                    ?.value
                    .trim() || ""

        };

    }


    /* =========================
       PLAYER DASHBOARD
    ========================= */

    function updateDashboard(
        registration = null
    ) {

        if (!registration) {

            registration =
                JSON.parse(

                    localStorage.getItem(
                        "ninjaMyRegistration"
                    )

                );

        }


        if (!registration) return;


        const dashboardIGN =
            document.getElementById(
                "dashboard-ign"
            );

        const dashboardUID =
            document.getElementById(
                "dashboard-uid"
            );

        const dashboardTournament =
            document.getElementById(
                "dashboard-tournament"
            );

        const registrationStatus =
            document.getElementById(
                "registration-status"
            );


        dashboardIGN.textContent =
            registration.ign;

        dashboardUID.textContent =
            registration.uid;

        dashboardTournament.textContent =
            registration.tournamentName;

        registrationStatus.textContent =
            registration.status;


        if (
            registration.status ===
            "Approved"
        ) {

            registrationStatus.style.color =
                "#00ff88";

            checkRoomAccess(
                registration
            );

        }


        else if (
            registration.status ===
            "Rejected"
        ) {

            registrationStatus.style.color =
                "#ff4d6d";

        }


        else {

            registrationStatus.style.color =
                "#ffcc00";

        }

    }


    updateDashboard();


    /* =========================
       PRIVATE ROOM ACCESS
    ========================= */

    function checkRoomAccess(
        registration
    ) {

        const roomLocked =
            document.getElementById(
                "room-locked"
            );

        const roomDetails =
            document.getElementById(
                "room-details"
            );


        const rooms =
            JSON.parse(

                localStorage.getItem(
                    "ninjaRooms"
                )

            ) || {};


        const room =
            rooms[
                registration.tournamentId
            ];


        if (
            registration.status ===
                "Approved" &&
            room
        ) {

            roomLocked.classList.add(
                "hidden"
            );

            roomDetails.classList.remove(
                "hidden"
            );


            document.getElementById(
                "room-id"
            ).textContent =
                room.roomId || "—";


            document.getElementById(
                "room-password"
            ).textContent =
                room.password || "—";


            document.getElementById(
                "room-match-time"
            ).textContent =
                room.matchTime || "—";


            document.getElementById(
                "room-map"
            ).textContent =
                room.map || "—";

        }

    }


    /* =========================
       SCREENSHOT PREVIEW
    ========================= */

    if (resultScreenshot) {

        resultScreenshot.addEventListener(
            "change",
            event => {

                const file =
                    event.target.files[0];


                if (!file) {

                    screenshotPreviewBox
                        .classList
                        .add("hidden");

                    return;

                }


                if (
                    !file.type.startsWith(
                        "image/"
                    )
                ) {

                    resultUploadStatus.textContent =
                        "Please select a valid image.";

                    resultUploadStatus.style.color =
                        "#ff4d6d";

                    resultScreenshot.value = "";

                    return;

                }


                const reader =
                    new FileReader();


                reader.onload =
                    function (event) {

                        screenshotPreview.src =
                            event.target.result;

                        screenshotPreviewBox
                            .classList
                            .remove("hidden");

                    };


                reader.readAsDataURL(
                    file
                );

            }
        );

    }


    /* =========================
       RESULT SUBMISSION
    ========================= */

    if (resultForm) {

        resultForm.addEventListener(
            "submit",
            event => {

                event.preventDefault();


                if (!currentUser) {

                    resultUploadStatus.textContent =
                        "Please login before submitting a result.";

                    resultUploadStatus.style.color =
                        "#ff4d6d";

                    openAuthModal();

                    return;

                }


                const file =
                    resultScreenshot.files[0];


                if (!file) {

                    resultUploadStatus.textContent =
                        "Please upload your match result screenshot.";

                    return;

                }


                const reader =
                    new FileReader();


                reader.onload =
                    function (event) {


                        const result = {

                            id:
                                "RESULT-" +
                                Date.now(),

                            userEmail:
                                currentUser.email,

                            tournamentId:
                                document
                                    .getElementById(
                                        "result-tournament"
                                    )
                                    .value,

                            ign:
                                document
                                    .getElementById(
                                        "result-ign"
                                    )
                                    .value
                                    .trim(),

                            uid:
                                document
                                    .getElementById(
                                        "result-uid"
                                    )
                                    .value
                                    .trim(),

                            kills:
                                Number(

                                    document
                                        .getElementById(
                                            "result-kills"
                                        )
                                        .value

                                ),

                            position:
                                Number(

                                    document
                                        .getElementById(
                                            "result-position"
                                        )
                                        .value

                                ),

                            booyah:
                                document
                                    .getElementById(
                                        "result-booyah"
                                    )
                                    .value,

                            screenshot:
                                event.target.result,

                            status:
                                "Pending Verification",

                            submittedAt:
                                new Date()
                                    .toISOString()

                        };


                        const results =
                            JSON.parse(

                                localStorage.getItem(
                                    "ninjaResults"
                                )

                            ) || [];


                        results.push(
                            result
                        );


                        try {

                            localStorage.setItem(

                                "ninjaResults",

                                JSON.stringify(
                                    results
                                )

                            );


                            resultUploadStatus.textContent =
                                "Result submitted successfully! Waiting for admin verification.";

                            resultUploadStatus.style.color =
                                "#45f3ff";


                            document.getElementById(
                                "result-verification-status"
                            ).textContent =
                                "Pending Verification";


                            resultForm.reset();


                            screenshotPreviewBox
                                .classList
                                .add("hidden");

                        }

                        catch (error) {

                            resultUploadStatus.textContent =
                                "Image is too large for demo storage. Firebase Storage will solve this later.";

                            resultUploadStatus.style.color =
                                "#ff4d6d";

                        }

                    };


                reader.readAsDataURL(
                    file
                );

            }
        );

    }


    /* =========================
       SUPPORT TICKET
    ========================= */

    if (contactForm) {

        contactForm.addEventListener(
            "submit",
            event => {

                event.preventDefault();


                const ticket = {

                    id:
                        "TICKET-" +
                        Date.now(),

                    ign:
                        document
                            .getElementById(
                                "support-ign"
                            )
                            .value
                            .trim(),

                    email:
                        document
                            .getElementById(
                                "support-email"
                            )
                            .value
                            .trim(),

                    message:
                        document
                            .getElementById(
                                "support-message"
                            )
                            .value
                            .trim(),

                    status:
                        "Open",

                    createdAt:
                        new Date()
                            .toISOString()

                };


                const tickets =
                    JSON.parse(

                        localStorage.getItem(
                            "ninjaSupportTickets"
                        )

                    ) || [];


                tickets.push(
                    ticket
                );


                localStorage.setItem(

                    "ninjaSupportTickets",

                    JSON.stringify(
                        tickets
                    )

                );


                supportStatus.textContent =
                    "Support ticket submitted successfully.";

                supportStatus.style.color =
                    "#45f3ff";


                contactForm.reset();

            }
        );

    }


    /* =========================
       ADMIN PANEL BUTTON
    ========================= */

    if (adminLoginBtn) {

        adminLoginBtn.addEventListener(
            "click",
            () => {

                window.location.href =
                    "admin.html";

            }
        );

    }


    /* =========================
       DEMO STATISTICS
    ========================= */

    function updateStatistics() {

        const registrations =
            JSON.parse(

                localStorage.getItem(
                    "ninjaRegistrations"
                )

            ) || [];


        const tournaments =
            JSON.parse(

                localStorage.getItem(
                    "ninjaTournaments"
                )

            ) || [];


        const results =
            JSON.parse(

                localStorage.getItem(
                    "ninjaResults"
                )

            ) || [];


        setText(
            "active-players",
            registrations.length
        );


        setText(
            "total-tournaments",

            tournaments.length > 0
                ? tournaments.length
                : 1

        );


        setText(
            "matches-played",
            results.length
        );


        const champions =
            results.filter(

                result =>
                    result.status ===
                        "Verified" &&
                    result.position === 1

            ).length;


        setText(
            "total-champions",
            champions
        );

    }


    function setText(
        id,
        value
    ) {

        const element =
            document.getElementById(id);

        if (element) {

            element.textContent =
                value;

        }

    }


    updateStatistics();


    /* =========================
       LOAD RESULT STATUS
    ========================= */

    function loadResultStatus() {

        if (!currentUser) return;


        const results =
            JSON.parse(

                localStorage.getItem(
                    "ninjaResults"
                )

            ) || [];


        const myResults =
            results.filter(

                result =>
                    result.userEmail ===
                    currentUser.email

            );


        if (myResults.length === 0) return;


        const latestResult =
            myResults[
                myResults.length - 1
            ];


        const statusElement =
            document.getElementById(
                "result-verification-status"
            );


        if (statusElement) {

            statusElement.textContent =
                latestResult.status;

        }

    }


    loadResultStatus();


    /* =========================
       COMMUNITY LINKS
    ========================= */

    const discordLink =
        document.getElementById(
            "discord-link"
        );

    const youtubeLink =
        document.getElementById(
            "youtube-link"
        );


    if (discordLink) {

        discordLink.addEventListener(
            "click",
            event => {

                if (
                    discordLink.getAttribute(
                        "href"
                    ) === "#"
                ) {

                    event.preventDefault();

                    alert(
                        "Discord link will be added by the admin."
                    );

                }

            }
        );

    }


    if (youtubeLink) {

        youtubeLink.addEventListener(
            "click",
            event => {

                if (
                    youtubeLink.getAttribute(
                        "href"
                    ) === "#"
                ) {

                    event.preventDefault();

                    alert(
                        "YouTube link will be added by the admin."
                    );

                }

            }
        );

    }

});