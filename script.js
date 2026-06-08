let chart;

// --------------------
// ANALYZE RESUME
// --------------------

async function analyzeResume() {

    const resumeText =
        document.getElementById("resume").value;

    const response =
        await fetch(
            "http://127.0.0.1:8000/analyze",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    resume: resumeText
                })
            }
        );

    const data =
        await response.json();

    document.getElementById("score").innerText =
        data.resume_score + "%";

    document.getElementById("match").innerText =
        data.career_match + "%";

    // Skills Found

    let skillsHTML = "";

    data.skills_found.forEach(skill => {

        skillsHTML +=
            `<li>✅ ${skill}</li>`;

    });

    document.getElementById(
        "skills"
    ).innerHTML = skillsHTML;

    // Missing Skills

    let missingHTML = "";

    data.missing_skills.forEach(skill => {

        missingHTML +=
            `<li>❌ ${skill}</li>`;

    });

    document.getElementById(
        "missing"
    ).innerHTML = missingHTML;

    // Roadmap

    let roadmapHTML = "";

    data.roadmap.forEach(item => {

        roadmapHTML +=
            `<li>🚀 ${item}</li>`;

    });

    document.getElementById(
        "roadmap"
    ).innerHTML = roadmapHTML;

    // Questions

    let questionHTML = "";

    data.interview_questions.forEach(question => {

        questionHTML +=
            `<li>🎤 ${question}</li>`;

    });

    document.getElementById(
        "questions"
    ).innerHTML = questionHTML;

    drawChart(
        data.skills_found.length,
        data.missing_skills.length
    );

    updateProgress(
        data.skills_found.length,
        data.skills_found.length +
        data.missing_skills.length
    );
}

// --------------------
// CHART
// --------------------

function drawChart(found, missing) {

    const ctx =
        document.getElementById(
            "skillChart"
        );

    if (chart) {
        chart.destroy();
    }

    chart = new Chart(ctx, {

        type: "bar",

        data: {

            labels: [
                "Skills Found",
                "Missing Skills"
            ],

            datasets: [{
                label: "Career Analysis",
                data: [
                    found,
                    missing
                ]
            }]
        }
    });
}

// --------------------
// PDF UPLOAD
// --------------------

async function uploadResume() {

    let fileInput =
        document.getElementById(
            "resumeFile"
        );

    let file =
        fileInput.files[0];

    if (!file) {

        alert(
            "Please select a PDF file"
        );

        return;
    }

    let formData =
        new FormData();

    formData.append(
        "file",
        file
    );

    let response =
        await fetch(
            "http://127.0.0.1:8000/upload-resume",
            {
                method: "POST",
                body: formData
            }
        );

    let data =
        await response.json();

    document.getElementById(
        "resume"
    ).value = data.resume_text;
}

// --------------------
// PROGRESS BAR
// --------------------

function updateProgress(
    found,
    total
) {

    let percent =
        Math.round(
            (found / total) * 100
        );

    let bar =
        document.getElementById(
            "progressBar"
        );

    bar.style.width =
        percent + "%";

    bar.innerText =
        percent + "%";
}

// --------------------
// CAREER SIMULATOR
// --------------------

function simulateCareer() {

    let role =
        document.getElementById(
            "targetRole"
        ).value.toLowerCase();

    let path = [];

    if (
        role.includes("cloud")
    ) {

        path = [
            "Month 1 → Linux",
            "Month 2 → AWS",
            "Month 3 → Docker",
            "Month 4 → Kubernetes",
            "Month 5 → Terraform",
            "Success Probability → 85%"
        ];
    }

    else if (
        role.includes("data")
    ) {

        path = [
            "Month 1 → Python",
            "Month 2 → SQL",
            "Month 3 → Pandas",
            "Month 4 → Machine Learning",
            "Month 5 → Deep Learning",
            "Success Probability → 80%"
        ];
    }

    else {

        path = [
            "Please enter a valid target role"
        ];
    }

    let html = "";

    path.forEach(item => {

        html +=
            `<li>🚀 ${item}</li>`;

    });

    document.getElementById(
        "careerPath"
    ).innerHTML = html;
}

// --------------------
// AI CAREER COACH
// --------------------

function askCoach() {

    let question =
        document.getElementById(
            "userQuestion"
        ).value.toLowerCase();

    let answer = "";

    if (
        question.includes("aws")
    ) {

        answer =
            "Learn AWS Cloud Practitioner → Solutions Architect → Build Projects.";
    }

    else if (
        question.includes("python")
    ) {

        answer =
            "Practice Python, APIs, Data Structures and Projects.";
    }

    else if (
        question.includes("interview")
    ) {

        answer =
            "Prepare projects, communication and mock interviews.";
    }

    else {

        answer =
            "Keep learning consistently and build real-world projects.";
    }

    document.getElementById(
        "coachAnswer"
    ).innerText = answer;
}
function downloadReport() {

    window.open(
        "http://127.0.0.1:8000/download-report",
        "_blank"
    );
}
function recommendJobs() {

    let role =
        document.getElementById(
            "targetRole"
        ).value.toLowerCase();

    let jobs = [];

    if(role.includes("cloud")){

        jobs = [
            "Cloud Engineer",
            "AWS Administrator",
            "DevOps Engineer",
            "Site Reliability Engineer",
            "Cloud Architect"
        ];
    }

    else if(role.includes("data")){

        jobs = [
            "Data Analyst",
            "Data Engineer",
            "Machine Learning Engineer",
            "AI Engineer",
            "Business Analyst"
        ];
    }

    else{

        jobs = [
            "Enter a target role first"
        ];
    }

    let html = "";

    jobs.forEach(job => {

        html += `<li>💼 ${job}</li>`;

    });

    document.getElementById(
        "jobs"
    ).innerHTML = html;
}
function downloadReport() {

    window.open(
        "http://127.0.0.1:8000/download-report",
        "_blank"
    );

}
function toggleTheme() {

    document.body.classList.toggle(
        "light-mode"
    );

}
async function loadHistory() {

    const response =
        await fetch(
            "http://127.0.0.1:8000/history"
        );

    const data =
        await response.json();

    let html = "";

    data.history.forEach(item => {

        html += `
        <li>
        ATS Score:
        ${item.score}% |
        Career Match:
        ${item.career_match}%
        </li>
        `;

    });

    document.getElementById(
        "history"
    ).innerHTML = html;
}