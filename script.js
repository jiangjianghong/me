// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {

    // 滚动监听，实现页面切换效果
    let isScrolling = false;
    let currentPage = 1;
    const totalPages = 2;

    // 监听滚轮事件
    window.addEventListener('wheel', function(e) {
        if (isScrolling) return;

        const delta = e.deltaY;
        const page1 = document.getElementById('page1');
        const page2 = document.getElementById('page2');

        // 向下滚动
        if (delta > 0 && currentPage === 1) {
            isScrolling = true;
            page2.scrollIntoView({ behavior: 'smooth' });
            currentPage = 2;

            // 触发第二页动画
            setTimeout(() => {
                activateTimelineAnimations();
            }, 300);

            setTimeout(() => {
                isScrolling = false;
            }, 1000);
        }
        // 向上滚动
        else if (delta < 0 && currentPage === 2) {
            isScrolling = true;
            page1.scrollIntoView({ behavior: 'smooth' });
            currentPage = 1;

            setTimeout(() => {
                isScrolling = false;
            }, 1000);
        }
    }, { passive: true });

    // 触发时间轴动画
    function activateTimelineAnimations() {
        const aboutContainer = document.querySelector('.about-container');
        const timelineItems = document.querySelectorAll('.timeline-item');

        aboutContainer.classList.add('active');

        timelineItems.forEach((item, index) => {
            setTimeout(() => {
                item.classList.add('active');
            }, index * 200);
        });
    }

    // 交叉观察器，用于检测元素是否进入视口
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (entry.target.id === 'page2') {
                    activateTimelineAnimations();
                }
            }
        });
    }, observerOptions);

    // 观察第二页
    const page2 = document.getElementById('page2');
    observer.observe(page2);

    // 为时间轴项添加鼠标跟随效果
    const timelineItems = document.querySelectorAll('.timeline-content');

    timelineItems.forEach(item => {
        item.addEventListener('mousemove', function(e) {
            const rect = item.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const deltaX = (x - centerX) / centerX;
            const deltaY = (y - centerY) / centerY;

            item.style.transform = `translateX(10px) perspective(1000px) rotateY(${deltaX * 2}deg) rotateX(${-deltaY * 2}deg)`;
        });

        item.addEventListener('mouseleave', function() {
            item.style.transform = 'translateX(10px)';
        });
    });

    // 平滑滚动到页面顶部（刷新时）
    window.scrollTo({
        top: 0,
        behavior: 'instant'
    });

    // 添加键盘导航
    document.addEventListener('keydown', function(e) {
        if (isScrolling) return;

        // 向下箭头或空格键
        if ((e.key === 'ArrowDown' || e.key === ' ') && currentPage === 1) {
            e.preventDefault();
            document.getElementById('page2').scrollIntoView({ behavior: 'smooth' });
            currentPage = 2;
            isScrolling = true;

            setTimeout(() => {
                activateTimelineAnimations();
            }, 300);

            setTimeout(() => {
                isScrolling = false;
            }, 1000);
        }
        // 向上箭头
        else if (e.key === 'ArrowUp' && currentPage === 2) {
            e.preventDefault();
            document.getElementById('page1').scrollIntoView({ behavior: 'smooth' });
            currentPage = 1;
            isScrolling = true;

            setTimeout(() => {
                isScrolling = false;
            }, 1000);
        }
    });

    // 添加触摸支持（移动端）
    let touchStartY = 0;
    let touchEndY = 0;

    document.addEventListener('touchstart', function(e) {
        touchStartY = e.touches[0].clientY;
    }, { passive: true });

    document.addEventListener('touchend', function(e) {
        if (isScrolling) return;

        touchEndY = e.changedTouches[0].clientY;
        const deltaY = touchStartY - touchEndY;

        // 向上滑动（向下翻页）
        if (deltaY > 50 && currentPage === 1) {
            document.getElementById('page2').scrollIntoView({ behavior: 'smooth' });
            currentPage = 2;
            isScrolling = true;

            setTimeout(() => {
                activateTimelineAnimations();
            }, 300);

            setTimeout(() => {
                isScrolling = false;
            }, 1000);
        }
        // 向下滑动（向上翻页）
        else if (deltaY < -50 && currentPage === 2) {
            document.getElementById('page1').scrollIntoView({ behavior: 'smooth' });
            currentPage = 1;
            isScrolling = true;

            setTimeout(() => {
                isScrolling = false;
            }, 1000);
        }
    }, { passive: true });

    // 添加页面可见性变化监听
    document.addEventListener('visibilitychange', function() {
        if (document.hidden) {
            // 页面隐藏时暂停动画
        } else {
            // 页面可见时恢复动画
            if (currentPage === 2) {
                activateTimelineAnimations();
            }
        }
    });
});
