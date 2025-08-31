/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/JSP_Servlet/JavaScript.js to edit this template
 */


(function () {
// لیست آدرس تصاویر (به‌ترتیب فریم‌ها)
    const images = [
       ' <img src="img/1.png" alt="">',
      '  <img src="img/2.png" alt="">',
       ' <img src="img/3.png" alt=""> ',
        '<img src="img/4.png" alt="">',
        '<img src="img/5.png" alt="">',
      '  <img src="img/6.png" alt="">',
       ' <img src="img/7.png" alt="">',
      '  <img src="img/8.png" alt="">',
     '   <img src="img/9.png" alt="">',
      '  <img src="img/10.png" alt="">',
        '<img src="img/11.png" alt="">',
       ' <img src="img/12.png" alt="">',
      '  <img src="img/13.png" alt="">',
        '<img src="img/14.png" alt="">',
       ' <img src="img/15.png" alt="">',
      '  <img src="img/16.png" alt="">'
    ];
    const bg = document.getElementById('bgA');
    let currentIndex = -1;

    function computeIndex() {
        const scrollY = window.scrollY || window.pageYOffset;
        const docHeight = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight);
        const winH = window.innerHeight;
        const maxScroll = Math.max(docHeight - winH, 1);
        const pct = scrollY / maxScroll;
        return Math.min(images.length - 1, Math.floor(pct * images.length));
    }

    function updateBackground() {
        const idx = computeIndex();
        if (idx !== currentIndex) {
            currentIndex = idx;
            bg.style.backgroundImage = `url(${images[idx]})`;
        }
    }

    window.addEventListener('scroll', updateBackground);
    window.addEventListener('resize', updateBackground);
    updateBackground();
})();
