// Simple Window Manager Logic for Windows 98 Theme

let zIndexCounter = 10;

function openWindow(id) {
    const win = document.getElementById(id);
    win.style.display = 'flex';
    bringToFront(id);
    updateTaskbar();
}

function closeWindow(id) {
    const win = document.getElementById(id);
    win.style.display = 'none';
    updateTaskbar();
}

function bringToFront(id) {
    // Remove active class from all windows
    document.querySelectorAll('.window').forEach(w => w.classList.remove('active'));
    
    // Add active class and increase z-index
    const win = document.getElementById(id);
    if(win.style.display === 'none') {
        win.style.display = 'flex';
    }
    win.style.zIndex = ++zIndexCounter;
    win.classList.add('active');
    
    updateTaskbar();
}

function updateTaskbar() {
    const taskbarTasks = document.getElementById('taskbar-tasks');
    taskbarTasks.innerHTML = '';
    
    document.querySelectorAll('.window').forEach(win => {
        if (win.style.display !== 'none') {
            const title = win.querySelector('.title-bar-text').innerText;
            const btn = document.createElement('button');
            btn.className = 'taskbar-btn' + (win.classList.contains('active') ? ' active' : '');
            btn.innerText = title;
            btn.onclick = () => bringToFront(win.id);
            taskbarTasks.appendChild(btn);
        }
    });
}

// Make windows draggable (Simple implementation)
document.querySelectorAll('.window').forEach(win => {
    const titleBar = win.querySelector('.title-bar');
    let isDragging = false;
    let offsetX, offsetY;

    titleBar.addEventListener('mousedown', (e) => {
        isDragging = true;
        bringToFront(win.id);
        
        const rect = win.getBoundingClientRect();
        offsetX = e.clientX - rect.left;
        offsetY = e.clientY - rect.top;
    });

    document.addEventListener('mousemove', (e) => {
        if (isDragging) {
            win.style.left = (e.clientX - offsetX) + 'px';
            win.style.top = (e.clientY - offsetY) + 'px';
        }
    });

    document.addEventListener('mouseup', () => {
        isDragging = false;
    });
});

// Focus window on click anywhere inside it
document.querySelectorAll('.window').forEach(win => {
    win.addEventListener('mousedown', () => {
        bringToFront(win.id);
    });
});

// Clock logic
setInterval(() => {
    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'
    minutes = minutes < 10 ? '0' + minutes : minutes;
    document.getElementById('clock').innerText = hours + ':' + minutes + ' ' + ampm;
}, 1000);

// Initialize taskbar on load
document.addEventListener('DOMContentLoaded', () => {
    updateTaskbar();
});
