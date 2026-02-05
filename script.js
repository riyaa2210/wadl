function showCareer() {
    let options = document.getElementsByName("interest");
    let result = document.getElementById("result");
    let selected = "";

    for (let i = 0; i < options.length; i++) {
        if (options[i].checked) {
            selected = options[i].value;
        }
    }

    if (selected === "") {
        result.innerHTML = "⚠️ Please select an option.";
        return;
    }

    if (selected === "technology") {
        result.innerHTML = `
        <h3>Suggested Careers:</h3>
        <ul>
            <li>Software Developer</li>
            <li>Web Developer</li>
            <li>Data Analyst</li>
        </ul>`;
    }

    else if (selected === "management") {
        result.innerHTML = `
        <h3>Suggested Careers:</h3>
        <ul>
            <li>Business Analyst</li>
            <li>Project Manager</li>
            <li>MBA Professional</li>
        </ul>`;
    }

    else if (selected === "creative") {
        result.innerHTML = `
        <h3>Suggested Careers:</h3>
        <ul>
            <li>UI/UX Designer</li>
            <li>Graphic Designer</li>
            <li>Content Creator</li>
        </ul>`;
    }

    else if (selected === "government") {
        result.innerHTML = `
        <h3>Suggested Careers:</h3>
        <ul>
            <li>UPSC / MPSC</li>
            <li>Banking (IBPS/SBI)</li>
            <li>SSC / Railway Jobs</li>
        </ul>`;
    }
}
