const loginPage = document.getElementById('loginPage');
const dashboardPage = document.getElementById('dashboardPage');
const loginForm = document.getElementById('loginForm');
const roleInput = document.getElementById('role');
const nameInput = document.getElementById('name');
const dashboardTitle = document.getElementById('dashboardTitle');
const welcomeText = document.getElementById('welcomeText');
const logoutBtn = document.getElementById('logoutBtn');

const roleSections = document.querySelectorAll('.role-dashboard');
const roleButtons = document.querySelectorAll('[data-role-target]');

const studentStatusBadge = document.getElementById('studentStatusBadge');
const parentStatusButtons = document.querySelectorAll('.btn-status[data-status]');

const teacherStatusButtons = document.querySelectorAll('.teacher-status');
const teacherStudentSelect = document.getElementById('teacherStudentSelect');
const teacherStudentList = document.getElementById('teacherStudentList');
const teacherActionText = document.getElementById('teacherActionText');
const messageParentBtn = document.getElementById('messageParentBtn');

const startTripBtn = document.getElementById('startTripBtn');
const sendLocationBtn = document.getElementById('sendLocationBtn');
const reportDelayBtn = document.getElementById('reportDelayBtn');
const driverStatusText = document.getElementById('driverStatusText');

const statusClassMap = {
    Waiting: 'waiting',
    'On Bus': 'onbus',
    'Picked Up': 'picked'
};

function showRole(role, userName = 'User') {
    roleSections.forEach(section => {
        section.style.display = section.id === role ? 'block' : 'none';
    });

    const roleLabel = role.charAt(0).toUpperCase() + role.slice(1);
    dashboardTitle.textContent = `${roleLabel} Dashboard`;
    welcomeText.textContent = `Welcome ${userName} (${roleLabel})`;
}

function switchToDashboard() {
    loginPage.classList.remove('active');
    dashboardPage.classList.add('active');
}

function switchToLogin() {
    dashboardPage.classList.remove('active');
    loginPage.classList.add('active');
    loginForm.reset();
}

function renderBadge(status) {
    return `<span class="badge ${statusClassMap[status]}">${status}</span>`;
}

loginForm.addEventListener('submit', event => {
    event.preventDefault();
    const role = roleInput.value;
    const userName = nameInput.value.trim() || 'User';

    switchToDashboard();
    showRole(role, userName);
});

roleButtons.forEach(button => {
    button.addEventListener('click', () => {
        showRole(button.dataset.roleTarget, nameInput.value.trim() || 'User');
    });
});

logoutBtn.addEventListener('click', switchToLogin);

parentStatusButtons.forEach(button => {
    button.addEventListener('click', () => {
        const status = button.dataset.status;
        studentStatusBadge.className = `badge ${statusClassMap[status]}`;
        studentStatusBadge.textContent = status;
    });
});

teacherStatusButtons.forEach(button => {
    button.addEventListener('click', () => {
        const selectedStudent = teacherStudentSelect.value;
        const status = button.dataset.status;
        const studentItem = [...teacherStudentList.querySelectorAll('li')].find(item => item.dataset.student === selectedStudent);

        if (studentItem) {
            studentItem.innerHTML = `${selectedStudent} ${renderBadge(status)}`;
            teacherActionText.textContent = `${selectedStudent} marked as ${status}.`;
        }
    });
});

messageParentBtn.addEventListener('click', () => {
    teacherActionText.textContent = `Message sent to ${teacherStudentSelect.value}'s parent.`;
});

startTripBtn.addEventListener('click', () => {
    driverStatusText.textContent = 'Trip started. Students are being picked up now.';
});

sendLocationBtn.addEventListener('click', () => {
    driverStatusText.textContent = 'Current location sent successfully (demo action).';
});

reportDelayBtn.addEventListener('click', () => {
    driverStatusText.textContent = 'Delay reported to school and parents (demo action).';
});
