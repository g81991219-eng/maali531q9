window.onload = function() {
    alert("مرحباً بك في موقعي! معكم الطالبة: [ معالي فرحان الشمري  ]");
    displayGreeting(); 
};

function displayGreeting() {
    const hours = new Date().getHours();
    let message = "";

    if (hours < 12) {
        message = "صباحك سعادة ورضى";
    } else if (hours >= 12 && hours < 24) {
        message = "مساء الإنجاز والجمال";
    } else {
        message = "أهلاً بكم في أي وقت غير ذلك";
    }

    document.getElementById("time-greeting").innerText = message;
}


const contactBtn = document.getElementById('contactBtn');
const contactInfo = document.getElementById('contact-info');
const welcomeMsg = document.getElementById('welcome-msg');

if (contactBtn) {
    contactBtn.addEventListener('click', function() {
        contactInfo.classList.toggle('hidden');
        if (!contactInfo.classList.contains('hidden')) {
            welcomeMsg.textContent = "شكراً لاهتمامكِ، فريقنا جاهز لخدمتكِ!";
            contactBtn.textContent = "إخفاء التفاصيل";
        } else {
            welcomeMsg.textContent = "مرحباً بكِ! اضغطي على الزر للتواصل معنا";
            contactBtn.textContent = "تفعيل الدعم الفني";
        }
    });
}