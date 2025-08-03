const menuBtn = document.querySelector('#menu-btn');
const navBar = document.querySelector('#nav-menu');
const closeBtn = document.querySelector('#close-btn');
const featuresBtn = document.querySelector('#features-btn');
const featuresUl = document.querySelector('#features-ul');
const companyBtn = document.querySelector('#company-btn');
const companyUl = document.querySelector('#company-ul');
const featuresArrow = document.querySelector('#features-arrow');
const companyArrow = document.querySelector('#company-arrow');



menuBtn.addEventListener('click', () => {
    navBar.style.display = 'block';
});

closeBtn.addEventListener('click', () => {
    const screenSize = window.innerWidth;
    if (screenSize >= 768) {
        navBar.style.display = 'block';
    }
    else {
        navBar.style.display = 'none';
    }

});

featuresBtn.addEventListener('click', () => {
    featuresUl.style.display = (featuresUl.style.display === 'block') ? 'none' : 'block';
    featuresArrow.style.transition = 'transform 0.3s ease';
    featuresArrow.style.transform = (featuresUl.style.display === 'block') ? 'rotate(180deg)' : 'rotate(0deg)';
});

companyBtn.addEventListener('click', () => {
    companyUl.style.display = (companyUl.style.display === 'block') ? 'none' : 'block';
    companyArrow.style.transition = 'transform 0.3s ease';
    companyArrow.style.transform = (companyUl.style.display === 'block') ? 'rotate(180deg)' : 'rotate(0deg)';
});