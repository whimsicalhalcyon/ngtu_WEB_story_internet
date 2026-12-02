'use strict'

document.addEventListener('DOMContentLoaded', function() {
    let articles = [
        {
            title: 'Что такое JavaScript и зачем он нужен',
            description: 'Разбираемся, зачем языку сценариев место на каждом сайте и с чего начать его изучение.'
        },
        {
            title: 'Методы массивов в JavaScript',
            description: 'Краткий обзор самых полезных методов: forEach, filter, map, slice и splice — с примерами.'
        },
        {
            title: 'Работа с формами в браузере',
            description: 'Как обрабатывать события отправки формы и сохранять данные пользователя в localStorage.'
        },
        {
            title: 'Геолокация в веб-приложениях',
            description: 'Используем Geolocation API, чтобы определять координаты пользователя и считать расстояния.'
        },
        {
            title: 'Видео и аудио на странице',
            description: 'Media API: управляем воспроизведением медиафайлов с помощью JavaScript.'
        },
        {
            title: 'Адаптивная вёрстка для начинающих',
            description: 'Медиазапросы, гибкие сетки и почему сайт должен быть удобен на любом экране.'
        }
    ]

    let list = document.querySelector('#articlesList')
    let input = document.querySelector('#filter-input')

    function contains(title, query) {
        let t = title.toLowerCase()
        let q = query.toLowerCase()

        for (let i = 0; i <= t.length - q.length; i++) {
            // метод с игнором регистра
        if (t.slice(i, i + q.length).localeCompare(q, 'ru', { sensitivity: 'base' }) === 0) {
            return true;
        }
    }
    return false;

    }

    function render(items) {
        list.innerHTML = ''
        items.forEach(element => {
            let div = document.createElement('div')
            div.innerHTML = `<h3>${element.title}</h3><p>${element.description}</p>`
            list.appendChild(div)
        });
    }

    input.addEventListener('input', function() {
        let query = input.value
        render(articles.filter(a=> contains(a.title, query)))
    })

    render(articles)
})