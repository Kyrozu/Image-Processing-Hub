//fetch sidebar
fetch("views/sidebar.html").then(function (response) {
    if (!response.ok) throw new Error("Status: " + response.status);
    return response.text();
}).then(function (response_text) {
    document.getElementById('sidebar').innerHTML = response_text;
}).catch(function (error) {
    document.getElementById('sidebar').textContent = "Could not load the page. Check your connection and reload.";
});
