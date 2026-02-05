const darkMode = document.querySelector('#darkmode');
const body = document.querySelector('body');
darkMode.addEventListener('click', (e) => {
    body.classList.toggle('bg-dark',);
    body.classList.toggle('text-light');
    if (body.classList.contains('bg-dark')) {
        darkMode.innerHTML = 'Light Mode';
    } else {
        darkMode.innerHTML = 'Dark Mode';
    }
});


const myform = document.querySelector('#myform');
const msg = document.querySelector('#msg');
const fName = document.querySelector('#fname');
const lName = document.querySelector('#lname');
const email = document.querySelector('#email');
const pswd = document.querySelector('#pswd1');
const pwd = document.querySelector('#pswd2');
const phone = document.querySelector('#phone');
const msg2 = document.querySelector('#msg2');
const msgn = document.querySelector('#msgn');
const users = document.querySelector('#users');


phone.addEventListener('input', () => {
  phone.value = phone.value.replace(/\D/g, '');
});
myform.addEventListener('submit', (e) => {
    e.preventDefault();
    if (fName.value.trim() === '' ||
        lName.value.trim() === '' ||
        email.value.trim() === '' ||
        pswd.value.trim() === '' ||
        pwd.value.trim() === '' ||
        phone.value.trim() === ''

    ) {
        msg.textContent = 'Fields cannot be empty';
        msg.className = 'error';
         setTimeout(() => {
            msg.textContent = '';
        }, 3000);
        return;
    }

    if (pswd.value !== pwd.value) {
        msg2.textContent ='passwords did not match';
        msg2.className ='error';
        setTimeout(() => {
            msg2.textContent = '';
        }, 3000);
        return;
    } 
    if(phone.value.length <10){
       msgn.textContent ='phone number cannot be less than 10';
       msgn.className ='error';
       setTimeout(() => {
            msgn.textContent = '';
        }, 3000);
        return;
    }
    if(pswd.value.length <8){
        msgn.textContent ='password is not strong';
        msgn.className ='error';
        setTimeout(() => {
            msgn.textContent = '';
        }, 3000);
        return;
    }else {
        msg.textContent ='Submitted Successfully';
        msg.className ='success';
        msg2.textContent ='passwords matched';
        msg2.className ='success';

        setTimeout(() => {
            msg.textContent = '';
            msg2.textContent = '';
        }, 3000);
        const li = document.createElement('li');
        li.innerHTML = `${fName.value} : ${lName.value} : ${email.value} : ${phone.value}`;
        users.appendChild(li);
    myform.reset();    
}
  
});

