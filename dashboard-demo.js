/**
 * dashboard-demo.js
 * يحاكي عمل الوكلاء في صفحة الـ Main
 */
console.log("Demo Script Loaded! Waiting 2 seconds to start...");
// بيانات المحادثة الوهمية
const demoScenario = [
    { agent: 'Manager', icon: '🧠', color: 'var(--manager)', text: 'Initializing workflow for market analysis. Research, analyze 2024 trends.' },
    { agent: 'Research', icon: '🔬', color: 'var(--research)', text: 'Searching deep data... Top 2024 trends identified: AI in personalization and automated content.' },
    { agent: 'Critic', icon: '🔍', color: 'var(--critic)', text: 'Data looks solid. Ensure you focus on the impact for small businesses, not just enterprise.' },
    { agent: 'Final', icon: '⭐', color: 'var(--final)', text: 'Compiling final report focusing on personalization impact for SMBs in 2024. Report is ready.' }
];

const messagesContainer = document.getElementById('dynamic-agent-messages');
const typingIndicator = document.getElementById('demo-typing-indicator');
const typingIcon = document.getElementById('typing-agent-icon');
const typingName = document.getElementById('typing-agent-name');
const chatWindow = document.getElementById('demo-chat-container');

let step = 0;

function showNextAgentMessage() {
    if (step >= demoScenario.length) {
        // إعادة المحاكاة بعد فترة
        setTimeout(() => {
            messagesContainer.innerHTML = '';
            step = 0;
            showNextAgentMessage();
        }, 5000);
        return;
    }

    const msgData = demoScenario[step];

    // 1. إظهار مؤشر الكتابة
    typingIndicator.style.display = 'flex';
    typingIcon.textContent = msgData.icon;
    typingName.textContent = msgData.agent;
    typingName.style.color = msgData.color;
    
    // سكرول لتحت تلقائياً
    chatWindow.scrollTop = chatWindow.scrollHeight;

    // 2. محاكاة وقت الكتابة
    const typingTime = msgData.text.length * 30; // 30ms لكل حرف

    setTimeout(() => {
        // 3. إخفاء مؤشر الكتابة وإضافة الرسالة كاملة
        typingIndicator.style.display = 'none';
        
        const messageDiv = document.createElement('div');
        messageDiv.className = 'demo-message';
        messageDiv.innerHTML = `
            <span class="demo-icon" style="border-color: ${msgData.color}">${msgData.icon}</span>
            <p style="border-color: ${msgData.color}40">${msgData.text}</p>
        `;
        
        messagesContainer.appendChild(messageDiv);
        chatWindow.scrollTop = chatWindow.scrollHeight;

        // 4. الانتقال للوكيل التالي
        step++;
        setTimeout(showNextAgentMessage, 1500); // فرق زمني بين الوكلاء

    }, typingTime);
}

// ابدأ المحاكاة عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    // تأخير بسيط قبل ما يبدأ الـ Manager
    setTimeout(showNextAgentMessage, 2000);
});
// كود زر العودة للأعلى
const backToTopBtn = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
    // يظهر الزر بعد النزول لـ 400 بيكسل
    if (window.scrollY > 400) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth' // سكرول ناعم للأعلى
    });
});// dashboard-demo.js

function openAuthModal() {
  const overlay = document.getElementById('auth-overlay');
  if(overlay) {
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden'; 
  }
}

function closeAuthModal(event) {
  const overlay = document.getElementById('auth-overlay');
  if(overlay) {
    overlay.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
}

//
function switchTab(type) {
  // 1. إخفاء كل الفورمات أولاً عن طريق إزالة كلاس active
  document.querySelectorAll('.auth-form').forEach(form => {
    form.classList.remove('active');
  });
  
  // 2. إظهار الفورم المطلوب فقط بناءً على النوع (login أو signup)
  if (type === 'login') {
    const loginForm = document.getElementById('login-form');
    if (loginForm) loginForm.classList.add('active');
  } else {
    const signupForm = document.getElementById('signup-form');
    if (signupForm) signupForm.classList.add('active');
  }
}
// تأكد من وجود دالة handleAuth لتجنب تعليق الفورم
function handleAuth(event, type) {
  event.preventDefault();
  window.location.href = 'workspace.html'; 
}