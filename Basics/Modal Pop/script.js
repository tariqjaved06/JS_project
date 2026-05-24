'use strict'

const openModalbtn = document.querySelector('.show-modal')
const modalOverlay = document.querySelector('.overlay')
const closeModalbtn = document.querySelector('.close-modal')
const modal = document.querySelector('.modal')


const openModal = function () {
    modal.classList.remove('hidden')
    modalOverlay.classList.remove('hidden')
}
const closeModal = function () {
    modal.classList.add('hidden')
    modalOverlay.classList.add('hidden')
}
openModalbtn.addEventListener('click' , openModal )
closeModalbtn.addEventListener('click' , closeModal)
modalOverlay.addEventListener('click' , closeModal)

document.addEventListener('keydown' , function (e) {
    if(e.key === 'Escape' && !modal.classList.contains('hidden')) closeModal()
})