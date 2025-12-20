const form = document.getElementById('loginForm');
const username = document.getElementById('username');
const password = document.getElementById('password');
const userError = document.getElementById('userError');
const passError = document.getElementById('passError');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    let valid = true;

    // Clear previous errors
    userError.innerText = '';
    passError.innerText = '';

    if(username.value.trim() === ''){
        userError.innerText = 'Username cannot be empty';
        valid = false;
    }

    if(password.value.trim() === ''){
        passError.innerText = 'Password cannot be empty';
        valid = false;
    }

    if(valid){
        alert(`Welcome, ${username.value}!`);
        form.reset();
    }
});
