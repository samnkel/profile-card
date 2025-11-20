
document.getElementById("updateNameBtn").addEventListener("click", function () {
    const newName = prompt("Enter a new name:");
    if (newName) {
        document.getElementById("profileName").textContent = newName;
    }
});


document.getElementById("updateRoleBtn").addEventListener("click", function () {
    const newRole = prompt("Enter a new role:");
    if (newRole) {
        document.getElementById("profileRole").textContent = newRole;
    }
 });





document.getElementById("changeImageBtn").addEventListener("click", function () {
    const newImageUrl = prompt("Enter a new image URL:");
    if (newImageUrl) {
        document.getElementById("profileImage").src = newImageUrl;
    }
});

