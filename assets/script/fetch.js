'use strict'

let button = document.querySelector('button')
let output = document.querySelector('.output')

button.addEventListener('click', function() {
    let xhr = new XMLHttpRequest()
    xhr.open('GET', 'https://jsonplaceholder.typicode.com/posts/1', true)

    xhr.onload = function() {
        if (xhr.status >= 200 && xhr.status < 300) {
            try {
                const data = JSON.parse(xhr.responseText)
                output.innerHTML = `
                    <h3>${data.title}</h3>
                    <p>${data.body}</p>
                `
            } catch (e) {
                output.textContent = e.message
            }
        }
    }

    xhr.onerror = function() {
        output.textContent = 'Сетевая ошибка'
    }

    xhr.send()  
})
