/* ==============================
   SHOW / HIDE PASSWORD
================================ */

function togglePassword(inputId, button) {

    const input = document.getElementById(inputId);

    if (input.type === "password") {

        input.type = "text";
        button.textContent = "Hide";

    } else {

        input.type = "password";
        button.textContent = "Show";

    }
}


/* ==============================
   START AI INTERVIEW
================================ */

const startButton =
    document.getElementById("startInterview");

const formMessage =
    document.getElementById("formMessage");


if (startButton) {

    startButton.addEventListener("click", function () {

        const domain =
            document.getElementById("domain").value;

        const date =
            document.getElementById("interviewDate").value;

        const name =
            document.getElementById("fullName")
                .value
                .trim();

        const education =
            document.getElementById("education").value;

        const experience =
            document.getElementById("experience").value;

        const difficulty =
            document.getElementById("difficulty").value;

        const interviewType =
            document.getElementById("interviewType").value;


        /* ==============================
           VALIDATION
        ============================== */

        if (
            !domain ||
            !date ||
            !name ||
            !education ||
            !experience ||
            !difficulty ||
            !interviewType
        ) {

            formMessage.textContent =
                "Please complete all fields.";

            formMessage.style.color =
                "#ef4444";

            return;
        }


        /* ==============================
           INTERVIEW DATA
        ============================== */

        const interviewData = {

            name: name,

            domain: domain,

            date: date,

            education: education,

            experience: experience,

            difficulty: difficulty,

            interviewType: interviewType

        };


        /* ==============================
           SAVE TO LOCAL STORAGE
        ============================== */

        localStorage.setItem(
            "mock_interview",
            JSON.stringify(interviewData)
        );


        /* ==============================
           SUCCESS MESSAGE
        ============================== */

        formMessage.textContent =
            "Your AI interview is ready!";

        formMessage.style.color =
            "#16a34a";


        /* 
           Later, when we create the actual
           interview page, we can use:

           window.location.href = "interview.html";
        */

    });

}
