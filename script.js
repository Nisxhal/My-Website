document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  const loginBtn = document.querySelector('.login-btn');
  const navbarCollapse = document.getElementById('navbarNav');
  const dashboard = document.getElementById('dashboard');
  const userDisplay = document.getElementById('userDisplay');
  const logoutBtn = document.getElementById('logoutBtn');
  const counterBtn = document.getElementById('counterBtn');
  const counter = document.getElementById('counter');
  const toggleThemeBtn = document.getElementById('toggleThemeBtn');
  const copyrightYear = document.getElementById('copyright-year');

  // Set copyright year
  if (copyrightYear) {
    copyrightYear.textContent = new Date().getFullYear();
  }

  // Login functionality
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const username = document.getElementById('username').value;
      const password = document.getElementById('password').value;

      if (username === 'admin' && password === 'pass') {
        const modal = bootstrap.Modal.getInstance(document.getElementById('loginModal'));
        modal.hide();

        loginBtn.classList.add('d-none');

        const userSpan = document.createElement('span');
        userSpan.className = 'navbar-text text-white me-2 animate__animated animate__fadeIn';
        userSpan.textContent = `Welcome, ${username}`;
        navbarCollapse.appendChild(userSpan);

        const navLogoutBtn = document.createElement('button');
        navLogoutBtn.className = 'btn btn-outline-warning animate__animated animate__fadeIn';
        navLogoutBtn.textContent = 'Logout';
        navLogoutBtn.setAttribute('aria-label', 'Logout from dashboard');
        navbarCollapse.appendChild(navLogoutBtn);

        if (dashboard && userDisplay) {
          userDisplay.textContent = username;
          dashboard.classList.remove('d-none');
          dashboard.classList.add('animate__animated', 'animate__fadeInUp');
        }

        const logoutHandler = () => {
          userSpan.classList.add('animate__animated', 'animate__fadeOut');
          navLogoutBtn.classList.add('animate__animated', 'animate__fadeOut');
          setTimeout(() => {
            userSpan.remove();
            navLogoutBtn.remove();
            loginBtn.classList.remove('d-none');
            loginBtn.classList.add('animate__animated', 'animate__fadeIn');
            if (dashboard) {
              dashboard.classList.add('d-none');
            }
            loginForm.reset();
            if (counter) {
              counter.textContent = '0';
            }
            localStorage.removeItem('isLoggedIn');
            localStorage.removeItem('username');
          }, 500);
        };

        navLogoutBtn.addEventListener('click', logoutHandler);
        if (logoutBtn) {
          logoutBtn.addEventListener('click', logoutHandler);
        }

        // Persist login state
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('username', username);
      } else {
        alert('Invalid credentials! Use username: admin, password: pass');
      }
    });

    // Check for persisted login state
    if (localStorage.getItem('isLoggedIn') === 'true' && localStorage.getItem('username')) {
      const username = localStorage.getItem('username');
      loginBtn.classList.add('d-none');

      const userSpan = document.createElement('span');
      userSpan.className = 'navbar-text text-white me-2 animate__animated animate__fadeIn';
      userSpan.textContent = `Welcome, ${username}`;
      navbarCollapse.appendChild(userSpan);

      const navLogoutBtn = document.createElement('button');
      navLogoutBtn.className = 'btn btn-outline-warning animate__animated animate__fadeIn';
      navLogoutBtn.textContent = 'Logout';
      navLogoutBtn.setAttribute('aria-label', 'Logout from dashboard');
      navbarCollapse.appendChild(navLogoutBtn);

      if (dashboard && userDisplay) {
        userDisplay.textContent = username;
        dashboard.classList.remove('d-none');
        dashboard.classList.add('animate__animated', 'animate__fadeInUp');
      }

      const logoutHandler = () => {
        userSpan.classList.add('animate__animated', 'animate__fadeOut');
        navLogoutBtn.classList.add('animate__animated', 'animate__fadeOut');
        setTimeout(() => {
          userSpan.remove();
          navLogoutBtn.remove();
          loginBtn.classList.remove('d-none');
          loginBtn.classList.add('animate__animated', 'animate__fadeIn');
          if (dashboard) {
            dashboard.classList.add('d-none');
          }
          loginForm.reset();
          if (counter) {
            counter.textContent = '0';
          }
          localStorage.removeItem('isLoggedIn');
          localStorage.removeItem('username');
        }, 500);
      };

      navLogoutBtn.addEventListener('click', logoutHandler);
      if (logoutBtn) {
        logoutBtn.addEventListener('click', logoutHandler);
      }
    }
  }

  // Counter functionality
  if (counterBtn && counter) {
    let count = parseInt(localStorage.getItem('counter') || '0');
    counter.textContent = count;
    counterBtn.addEventListener('click', () => {
      count++;
      counter.textContent = count;
      counter.classList.add('animate__animated', 'animate__tada');
      counter.style.color = count % 2 === 0 ? '#198754' : '#0d6efd';
      setTimeout(() => counter.classList.remove('animate__tada'), 500);
      localStorage.setItem('counter', count);
    });
  }

  // Theme toggle functionality
  if (toggleThemeBtn) {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      document.body.classList.add('dark-mode');
      toggleThemeBtn.textContent = 'Light Theme';
    }
    toggleThemeBtn.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');
      const isDarkMode = document.body.classList.contains('dark-mode');
      toggleThemeBtn.textContent = isDarkMode ? 'Light Theme' : 'Dark Theme';
      document.body.classList.add('animate__animated', 'animate__fadeIn');
      setTimeout(() => document.body.classList.remove('animate__fadeIn'), 500);
      localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    });
  }

  // Accessibility: Keyboard navigation for buttons
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('keypress', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        btn.click();
      }
    });
  });
});