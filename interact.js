
const loginForm = document.getElementById('loginForm');


loginForm.addEventListener('submit', function(event) {
    
    event.preventDefault(); 
    
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    
    if(email === '' || password === '') {
        alert('請填寫電子郵件與密碼！');
    } else {
        
        console.log('攔截到的帳號:', email);
        console.log('攔截到的密碼:', '********'); 
        alert('登入請求已送出 (僅為前端模擬)');
    }
});