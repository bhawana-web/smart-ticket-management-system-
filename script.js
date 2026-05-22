let id = 1;

function addTicket(){

    let title = document.getElementById("title").value;

    let table = document.getElementById("ticketList");

    let row = table.insertRow();

    row.innerHTML = `
        <td>${id}</td>
        <td>${title}</td>
        <td>Open</td>
    `;

    id++;

}