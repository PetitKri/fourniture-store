const pics = document.querySelectorAll('.item');
pics.forEach(item => {
    item.addEventListener ('mouseover', ()=> {
        removeFocus();
        item.classList.add ('selected')
    })

removeFocus= ()=> {
    pics.forEach (item => {
        item.classList.remove ('selected');
    })
}
})