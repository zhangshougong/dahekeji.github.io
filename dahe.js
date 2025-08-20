// 导航高亮，根据当前页面路径判断
const currentPage = window.location.pathname.split('/').pop();
const navLinks = document.querySelectorAll('.nav a');

navLinks.forEach(link => {
  const linkHref = link.getAttribute('href');
  if (currentPage === linkHref) {
    link.classList.add('active');
  }
  
  
});


        // 导航栏滚动效果
        window.addEventListener('scroll', function() {
            const navbar = document.getElementById('navbar');
            if (window.scrollY > 30) {
                navbar.classList.add('navbar-scrolled');
            } else {
                navbar.classList.remove('navbar-scrolled');
            }
        });
        
        // 移动端菜单切换
        document.getElementById('menu-toggle').addEventListener('click', function() {
            const mobileMenu = document.getElementById('mobile-menu');
            mobileMenu.classList.toggle('hidden');
        });
        
        // 轮播图功能
        document.addEventListener('DOMContentLoaded', function() {
            const carousel = document.getElementById('carousel');
            const track = document.getElementById('carousel-track');
            const slides = document.querySelectorAll('.carousel-slide');
            const prevBtn = document.getElementById('prev-btn');
            const nextBtn = document.getElementById('next-btn');
            const indicators = document.querySelectorAll('.carousel-indicator');
            let currentIndex = 0;
            const slideCount = slides.length;
            
            // 更新轮播显示
            function updateCarousel() {
                const slideWidth = slides[0].offsetWidth;
                track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
                
                // 更新指示器
                indicators.forEach((indicator, index) => {
                    if (index === currentIndex) {
                        indicator.classList.remove('bg-gray-300');
                        indicator.classList.add('bg-primary');
                    } else {
                        indicator.classList.remove('bg-primary');
                        indicator.classList.add('bg-gray-300');
                    }
                });
            }
            
            // 下一张
            function nextSlide() {
                currentIndex = (currentIndex + 1) % slideCount;
                updateCarousel();
            }
            
            // 上一张
            function prevSlide() {
                currentIndex = (currentIndex - 1 + slideCount) % slideCount;
                updateCarousel();
            }
            
            // 事件监听
            nextBtn.addEventListener('click', nextSlide);
            prevBtn.addEventListener('click', prevSlide);
            
            // 指示器点击
            indicators.forEach(indicator => {
                indicator.addEventListener('click', () => {
                    currentIndex = parseInt(indicator.dataset.index);
                    updateCarousel();
                });
            });
            
            // 自动轮播
            let autoplayInterval = setInterval(nextSlide, 5000);
            
            // 鼠标悬停暂停自动轮播
            carousel.addEventListener('mouseenter', () => {
                clearInterval(autoplayInterval);
            });
            
            carousel.addEventListener('mouseleave', () => {
                autoplayInterval = setInterval(nextSlide, 5000);
            });
            
            // 窗口大小改变时更新轮播
            window.addEventListener('resize', updateCarousel);
            
            // 页面加载动画
            const sections = document.querySelectorAll('section > div > div');
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('fade-in');
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.1 });
            
            sections.forEach(section => {
                observer.observe(section);
            });
        });
  

  // 为每个布局项添加鼠标事件监听
  document.querySelectorAll('.layout-list-item').forEach(item => {
    // 鼠标进入时显示描述
    item.addEventListener('mouseenter', function() {
      this.querySelector('.item-description').style.transform = 'translateY(0)';
      this.style.transform = 'translateY(-5px)';
      this.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
    });
    
    // 鼠标离开时隐藏描述
    item.addEventListener('mouseleave', function() {
      this.querySelector('.item-description').style.transform = 'translateY(100%)';
      this.style.transform = 'translateY(0)';
      this.style.boxShadow = 'none';
    });
  });

        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        primary: '#2E7D32', // 主色调：绿色，体现环保理念
                        secondary: '#66BB6A', // 次要绿色
                        accent: '#FF8F00', // 强调色：橙色
                        neutral: '#F5F7FA', // 背景色：浅灰
                        dark: '#263238', // 文字深色
                    },
                    fontFamily: {
                        sans: ['Inter', 'system-ui', 'sans-serif'],
                    },
                }
            }
        }
