function showPage(pageId) {
    document.getElementById('signup-page').classList.add('hidden');
    document.getElementById('login-page').classList.add('hidden');
    document.getElementById('welcome-page').classList.add('hidden');
    document.getElementById(pageId).classList.remove('hidden');
}

document.getElementById('signup-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('reg-name').value;
    const user = document.getElementById('reg-user').value;
    const pass = document.getElementById('reg-pass').value;
    const userData = { name: name, password: pass };
    localStorage.setItem(user, JSON.stringify(userData));
    alert("Account Created! Please login.");
    showPage('login-page');
});

document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const user = document.getElementById('login-user').value;
    const pass = document.getElementById('login-pass').value;
    const errorMsg = document.getElementById('login-error');
    const storedData = localStorage.getItem(user);

    if (storedData) {
        const parsedData = JSON.parse(storedData);
        if (parsedData.password === pass) {
            localStorage.setItem('currentUser', parsedData.name);
            document.getElementById('welcome-text').innerText = "Welcome, " + parsedData.name + "!";
            showPage('welcome-page');
        } else {
            errorMsg.style.display = "block";
        }
    } else {
        errorMsg.style.display = "block";
    }
});

function logout() {
    localStorage.removeItem('currentUser');
    showPage('login-page');
}