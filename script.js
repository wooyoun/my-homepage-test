/* script.js */

document.addEventListener('DOMContentLoaded', function() {
    
    // 1. 모바일 메뉴 토글 기능
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if(mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // 2. 스크롤 네비게이션 시 부드럽게 이동
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            navLinks.classList.remove('active'); // 클릭 시 모바일 메뉴 닫기
            
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70, // 헤더 높이만큼 빼줌
                    behavior: 'smooth'
                });
            }
        });
    });

    // 3. 자바스크립트 Chart.js 환경 데이터 시각화 (Mock 데이터 활용)
    const ctx = document.getElementById('envChart');
    if(ctx) {
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월'],
                datasets: [
                    {
                        label: '악취 민원 발생 건수',
                        data: [65, 59, 80, 81, 56, 45, 30, 20],
                        borderColor: '#0A192F', // 네이비
                        backgroundColor: 'rgba(10, 25, 47, 0.1)',
                        borderWidth: 2,
                        tension: 0.4, // 곡선
                        fill: true
                    },
                    {
                        label: '환경 개선 설비 가동률 (%)',
                        data: [40, 45, 55, 60, 75, 85, 90, 95],
                        borderColor: '#D4AF37', // 골드
                        backgroundColor: 'rgba(212, 175, 55, 0.1)',
                        borderWidth: 2,
                        tension: 0.4,
                        fill: false
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }
});
