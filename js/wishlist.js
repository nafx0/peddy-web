const loadWishList = (data) => {
    const wishList = document.getElementById('wishlist')
    const div = document.createElement('div')
    div.innerHTML = `
    <img src="${data}">
    `
    div.classList = "rounded-lg py-3 px-5 mx-auto"
    wishList.append(div)
}