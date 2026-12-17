const cl = console.log();


const login = document.getElementById('login');
const emailControl = document.getElementById('email');
const passwordControl = document.getElementById('password');



function toDashboard(){
    window.location.href = 'dashboard.html'
}


function onLogin (event) {
    event.preventDefault();
    setTimeout(() => {
        if(emailControl.value == 'sajid@gmail.com' && passwordControl.value == 'zaq1ZAQ!'){
            swal.fire({
                title : 'Log In Successfully !!',
                icon : 'success',
                timer : 3000
            }).then(()=>{
                toDashboard()
            })  
        }else{
            swal.fire({
                title : 'Invalid email or password',
                icon : 'error',
                timer : 3000
            })
        }
    }, 400);
}


login.addEventListener('submit', onLogin)