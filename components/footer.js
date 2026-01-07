class CustomFooter extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        footer {
          background: linear-gradient(135deg, #1e293b, #0f172a);
          position: relative;
          overflow: hidden;
        }
        footer::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: url('http://static.photos/abstract/1200x630/10') center/cover;
          opacity: 0.05;
          z-index: 0;
        }
        .footer-link {
          transition: all 0.3s ease;
          position: relative;
        }
        .footer-link:hover {
          color: #3B82F6;
          transform: translateX(-5px);
        }
        .footer-link i {
          transition: all 0.3s ease;
        }
        .footer-link:hover i {
          transform: translateX(-3px);
        }
        .social-icon {
          transition: all 0.3s ease;
          background: rgba(255, 255, 255, 0.1);
        }
        .social-icon:hover {
          transform: translateY(-3px) scale(1.1);
          background: rgba(59, 130, 246, 0.8);
        }
        .contact-item {
          transition: all 0.3s ease;
        }
        .contact-item:hover {
          color: white;
        }
        .contact-item:hover i {
          color: #3B82F6;
          transform: scale(1.1);
        }
        .footer-divider {
          border-color: rgba(255, 255, 255, 0.1);
        }
      </style>
      <footer class="text-white pt-16 pb-8 relative z-10">
<div class="container mx-auto px-4 md:px-10">
          <div class="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div>
              <h3 class="text-xl font-bold mb-6 flex items-center text-white">
                <i data-feather="home" class="w-6 h-6 mr-2 text-primary"></i>
                <span class="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">BuildWise</span>
              </h3>
<p class="text-gray-400 mb-6">پلتفرم هوشمند تخمین هزینه ساخت و ساز و ارتباط با پیمانکاران معتبر</p>
              <div class="flex space-x-4 space-x-reverse">
                <a href="#" class="social-icon bg-gray-700 p-3 rounded-full">
                  <i data-feather="instagram" class="w-5 h-5"></i>
                </a>
                <a href="#" class="social-icon bg-gray-700 p-3 rounded-full">
                  <i data-feather="twitter" class="w-5 h-5"></i>
                </a>
                <a href="#" class="social-icon bg-gray-700 p-3 rounded-full">
                  <i data-feather="linkedin" class="w-5 h-5"></i>
                </a>
                <a href="#" class="social-icon bg-gray-700 p-3 rounded-full">
                  <i data-feather="youtube" class="w-5 h-5"></i>
                </a>
              </div>
            </div>
            
            <div>
              <h4 class="text-lg font-bold mb-6">لینک‌های سریع</h4>
              <ul class="space-y-3">
                <li><a href="#estimate" class="footer-link text-gray-400 hover:text-white flex items-center"><i data-feather="chevron-left" class="w-4 h-4 ml-1"></i> تخمین قیمت</a></li>
                <li><a href="#contractors" class="footer-link text-gray-400 hover:text-white flex items-center"><i data-feather="chevron-left" class="w-4 h-4 ml-1"></i> پیمانکاران</a></li>
                <li><a href="#about" class="footer-link text-gray-400 hover:text-white flex items-center"><i data-feather="chevron-left" class="w-4 h-4 ml-1"></i> درباره ما</a></li>
                <li><a href="#contact" class="footer-link text-gray-400 hover:text-white flex items-center"><i data-feather="chevron-left" class="w-4 h-4 ml-1"></i> تماس با ما</a></li>
              </ul>
            </div>
            
            <div>
              <h4 class="text-lg font-bold mb-6">خدمات</h4>
              <ul class="space-y-3">
                <li><a href="#" class="footer-link text-gray-400 hover:text-white flex items-center"><i data-feather="chevron-left" class="w-4 h-4 ml-1"></i> ساخت و ساز</a></li>
                <li><a href="#" class="footer-link text-gray-400 hover:text-white flex items-center"><i data-feather="chevron-left" class="w-4 h-4 ml-1"></i> بازسازی</a></li>
                <li><a href="#" class="footer-link text-gray-400 hover:text-white flex items-center"><i data-feather="chevron-left" class="w-4 h-4 ml-1"></i> نوسازی</a></li>
                <li><a href="#" class="footer-link text-gray-400 hover:text-white flex items-center"><i data-feather="chevron-left" class="w-4 h-4 ml-1"></i> تعمیرات</a></li>
              </ul>
            </div>
            
            <div>
              <h4 class="text-lg font-bold mb-6">تماس با ما</h4>
              <ul class="space-y-3">
                <li class="flex items-center text-gray-400">
                  <i data-feather="map-pin" class="w-5 h-5 ml-2"></i>
                  <span>تهران، خیابان ولیعصر، پلاک ۱۲۳۴</span>
                </li>
                <li class="flex items-center text-gray-400">
                  <i data-feather="phone" class="w-5 h-5 ml-2"></i>
                  <span>۰۲۱-۱۲۳۴۵۶۷۸</span>
                </li>
                <li class="flex items-center text-gray-400">
                  <i data-feather="mail" class="w-5 h-5 ml-2"></i>
                  <span>info@buildwise.ir</span>
                </li>
              </ul>
            </div>
          </div>
          <div class="border-t footer-divider mt-12 pt-8 text-center text-gray-400">
<p>© ${new Date().getFullYear()} BuildWise. تمام حقوق محفوظ است.</p>
          </div>
        </div>
      </footer>
    `;
  }
}

customElements.define('custom-footer', CustomFooter);