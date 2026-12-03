'use strict'

function taskOne() {
    let h1 = document.querySelector('h1')
    console.log(h1.textContent)
}

taskOne()

function FuncGetDate() {
    let date = new Date()
    alert(date)
}


document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('form')
    const success_message = document.querySelector('successMessage')
    const greeting = document.querySelector('greeting')

    let user_name = form.elements['name']
    let user_email = form.elements['email']
    let user_topic = form.elements['topic']
    let user_message = form.elements['message'] 

    const saved_name = localStorage.getItem('user_name')
    const saved_message = localStorage.getItem('user_message')
    
    if(saved_name) {
        greeting.textContent = `Добро пожаловать ${saved_name}`
        greeting.style.display = 'block'
    }

    if(saved_message) {
        user_message.value = saved_message
    }

    form.addEventListener('submit', function(e) {
        e.preventDefault()

        const userData = {
            name: user_name.value,
            email: user_email.value,
            topic: user_topic.value,
            message: user_message.value
        }

        localStorage.setItem('user_name', userData.name)
        localStorage.setItem('user_email', userData.email)
        localStorage.setItem('user_topic', userData.topic)
        localStorage.setItem('user_message', userData.message)

        form.style.display = 'none'
        success_message.style.display = 'block'

        greeting.textContent = `Добрый день, ${userData.name}`
        greeting.style.display = 'block'
    })
})
