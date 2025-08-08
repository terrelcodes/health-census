
const report = document.getElementById("report");
const btnSearch = document.getElementById('btnSearch');
const patients: Patient[] = [];

interface Patient {
    name: string;
    age: string;
    gender: string;
    condition: string;
}

function generateReport() {
    const numPatients = patients.length;
    const conditionsCount: Record<string, number> = {
        Diabetes: 0,
        Thyroid: 0,
        "High Blood Pressure": 0,
    };
    const genderConditionsCount: Record<string, Record<string, number>> = {
        Male: {
            Diabetes: 0,
            Thyroid: 0,
            "High Blood Pressure": 0,
        },
        Female: {
            Diabetes: 0,
            Thyroid: 0,
            "High Blood Pressure": 0,
        },
    };
    for (const patient of patients) {
        conditionsCount[patient.condition as keyof typeof conditionsCount]++;
        genderConditionsCount[patient.gender as keyof typeof genderConditionsCount][patient.condition as keyof typeof genderConditionsCount[typeof patient.gender]]++;
    }
    const report_data = [];
    let node = document.createElement("div")
    let p = document.createElement("p")
    p.appendChild(document.createTextNode(`Number of patients: ${numPatients}`))
    node.appendChild(p)
    p = document.createElement("h3")
    p.appendChild(document.createTextNode(`Conditions Breakdown:`))
    node.appendChild(p)
    let table = document.createElement("table")
    let thead = document.createElement("thead")
    let tr = document.createElement("tr")
    let th = document.createElement("th")
    th.appendChild(document.createTextNode("Condition"))
    tr.appendChild(th)
    th = document.createElement("th")
    th.appendChild(document.createTextNode("Female"))
    tr.appendChild(th)
    th = document.createElement("th")
    th.appendChild(document.createTextNode("Male"))
    tr.appendChild(th)
    th = document.createElement("th")
    th.appendChild(document.createTextNode("Total")) 
    tr.appendChild(th)
    thead.appendChild(tr)
    table.appendChild(thead)
    let tbody = document.createElement("tbody")
    for (const condition in conditionsCount) {
        let tr = document.createElement("tr")
        let th = document.createElement("th")
        th.appendChild(document.createTextNode(condition))
        tr.appendChild(th)
        let td = document.createElement("td")
        td.appendChild(document.createTextNode(genderConditionsCount["Female"][condition].toString()))
        tr.appendChild(td)
        td = document.createElement("td")
        td.appendChild(document.createTextNode(genderConditionsCount["Male"][condition].toString()))
        tr.appendChild(td)
        td = document.createElement("td")
        td.appendChild(document.createTextNode(conditionsCount[condition].toString()))
        tr.appendChild(td)
        table.appendChild(tr)
        tbody.appendChild(tr)
        table.appendChild(tbody)
    }
    node.appendChild(table)
   
    report!.appendChild(node)
}

function handleSubmit(event: Event) {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const formData = new FormData(form);
    const name = formData.get("name") as string
    const age = formData.get("age") as string
    const gender = formData.get("gender") as string
    const condition = formData.get("condition") as string
    if (!name || !age || !gender || !condition) {
        alert("Please fill in all fields")
        return;
    }

    const patient: Patient = { name, age, gender, condition };
    patients.push(patient)
    form.reset()
    generateReport()
}



document.addEventListener("DOMContentLoaded", () => {
    console.log("DOMContentLoaded");
    const addPatientForm = document.getElementById("patientForm") as HTMLFormElement;
    console.log("patientForm:", addPatientForm);
    addPatientForm!.addEventListener("submit", handleSubmit);
});