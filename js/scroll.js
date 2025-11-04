const viewBtn = document.getElementById('view-btn')
const shopSection = document.getElementById('shop-section')
viewBtn.addEventListener('click', () => {
    shopSection.scrollIntoView({ behavior: 'smooth' });
});
