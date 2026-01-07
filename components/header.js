class CustomHeader extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        .header-container {
          background-color: rgba(255, 255, 255, 0.95);
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          backdrop-filter: blur(10px);
          transition: all 0.3s ease;
        }
        .header-container.scrolled {
          box-shadow: 0 2px 15px rgba(0, 0, 0, 0.1);
          background-color: rgba(255, 255, 255, 0.98);
        }
        .nav-link {
          position: relative;
          transition: all 0.3s ease;
        }
        .nav-link:after {
          content: '';
          position: absolute;
          width: 0;
          height: 2px;
          bottom: -2px;
          left: 0;
          background: linear-gradient(90deg, #1E40AF, #3B82F6);
          transition: width 0.3s ease, opacity 0.3s ease;
          opacity: 0;
        }
        .nav-link:hover {
          color: #1E40AF;
        }
        .nav-link:hover:after {
          width: 100%;
          opacity: 1;
        }
        #mobile-menu-button {
          transition: all 0.3s ease;
        }
        #mobile-menu-button:hover {
          color: #1E40AF;
          transform: scale(1.1);
        }
        .mobile-menu {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          border-radius: 0 0 12px 12px;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05);
        }
        .mobile-menu.open {
          max-height: 500px;
        }
        .mobile-menu a {
          transition: all 0.2s ease;
          border-radius: 8px;
        }
        .mobile-menu a:hover {
          background: rgba(30, 64, 175, 0.1);
          transform: translateX(-5px);
        }
      </style>
      <header class="header-container sticky top-0 z-50 transition-all duration-300">
<div class="container mx-auto px-4 py-4">
          <div class="flex justify-between items-center">
            <div class="flex items-center">
              <a href="/" class="flex items-center">
                <i data-feather="home" class="w-8 h-8 text-primary mr-2"></i>
                <span class="text-xl font-bold text-gray-800">BuildWise</span>
              </a>
            </div>
            
            <div class="hidden md:flex items-center space-x-2 space-x-reverse">
              <a href="#estimate" class="nav-link px-4 py-2 text-gray-700 hover:text-primary">تخمین قیمت</a>
              <a href="#contractors" class="nav-link px-4 py-2 text-gray-700 hover:text-primary">پیمانکاران</a>
              <a href="#about" class="nav-link px-4 py-2 text-gray-700 hover:text-primary">درباره ما</a>
              <a href="#contact" class="nav-link px-4 py-2 text-gray-700 hover:text-primary">تماس با ما</a>
              <a href="#" class="bg-primary text-white px-6 py-2 rounded-lg hover:bg-blue-800 transition">ورود / ثبت‌نام</a>
            </div>
            
            <button id="mobile-menu-button" class="md:hidden text-gray-700 focus:outline-none">
              <i data-feather="menu" class="w-6 h-6"></i>
            </button>
          </div>
          
          <div id="mobile-menu" class="mobile-menu md:hidden">
            <div class="pt-4 pb-2 space-y-2">
              <a href="#estimate" class="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">تخمین قیمت</a>
              <a href="#contractors" class="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">پیمانکاران</a>
              <a href="#about" class="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">درباره ما</a>
              <a href="#contact" class="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">تماس با ما</a>
              <a href="#" class="block px-4 py-2 bg-primary text-white rounded-lg text-center">ورود / ثبت‌نام</a>
            </div>
          </div>
        </div>
      </header>
    `;

    // Mobile menu toggle
    const menuButton = this.shadowRoot.getElementById('mobile-menu-button');
    const mobileMenu = this.shadowRoot.getElementById('mobile-menu');

    menuButton.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
      const icon = menuButton.querySelector('i');
      if (mobileMenu.classList.contains('open')) {
        feather.replace();
        icon.setAttribute('data-feather', 'x');
      } else {
        feather.replace();
        icon.setAttribute('data-feather', 'menu');
      }
      feather.replace();
    });
  }
}

customElements.define('custom-header', CustomHeader);