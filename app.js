let members = [];

function addMember() {

    let name = document.getElementById("name").value;
    let phone = document.getElementById("phone").value;
    let status = document.getElementById("status").value;

    if(name === "" || phone === "") {
        alert("Remplir tous les champs !");
        return;
    }

    members.push({ name, phone, status });

    document.getElementById("name").value = "";
    document.getElementById("phone").value = "";

    updateUI();
}

function updateUI() {

    let list = document.getElementById("list");
    list.innerHTML = "";

    let total = members.length;
    let ok = 0;
    let late = 0;

    members.forEach((m, index) => {

        if(m.status === "ok") ok++;
        else late++;

        list.innerHTML += `
            <tr>
                <td>${m.name}</td>
                <td>${m.phone}</td>
                <td>${m.status === "ok" ? "À jour" : "En retard"}</td>
                <td><button onclick="deleteMember(${index})">Supprimer</button></td>
            </tr>
        `;
    });

    document.getElementById("total").innerText = total;
    document.getElementById("upToDate").innerText = ok;
    document.getElementById("late").innerText = late;
}

function deleteMember(index) {
    members.splice(index, 1);
    updateUI();
}