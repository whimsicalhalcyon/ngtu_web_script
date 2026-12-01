'use strict'

// Задание 1. Создайте объект let obj = {a: 1, b: 2, c: 3}. Выведите на экран элемент с ключом 'c' двумя способами: через квадратные скобки и как свойство объекта:

function taskOne() {
    let obj = {
        a: 1,
        b: 2, 
        c: 3
    }

    console.log(obj.c)
    console.log(obj["c"])

}

//taskOne()

// Задание 2. Создайте объект с днями недели. Ключами в нем должны служить номера дней от начала недели (понедельник - первый и т.д.). Выведите на экран текущий день недели.

function taskTwo() {
    let week = {
        1: 'Понедельник',
        2: 'Вторник',
        3: 'Среда',
        4: 'Четверг',
        5: 'Пятница',
        6: 'Суббота',
        7: 'Воскресенье'
    }

    let date = new Date()

    let day = date.getDay()

    for(let num in week) {
        if (num == day) 
            console.log(num)
    }
}

//taskTwo()

// Задание 3. Сформируйте массив, состоящий из 20 целых чисел. Найдите среднее арифметическое его элементов

function taskThree() {
    let arr = []

    for(let i = 0; i < 20; i++) {
        let elem = Math.floor(Math.random() * (20 - 1 + 1)) + 1
        arr.push(elem)
    }

    console.log(arr)

    let summ = 0;

    summ = arr.forEach(elem => {
        summ += elem
    })

    console.log(Math.floor(summ / arr.length))
    console.log(summ / arr.length)

}
//taskThree()

//Задание 4. Даны два массива: ['a', 'b', 'c'] и [1, 2, 3]. Объедините их вместе с помощью метода contact.

function taskFour() {
    let arr_one =  ['a', 'b', 'c']
    let arr_two = [1, 2, 3]

    console.log(arr_one.concat(arr_two))
}

//taskFour();

// Задание 5. Дан массив ['a', 'b', 'c']. Добавьте ему в конец элементы 1, 2, 3

function taskFive() {
    let arr = ['a', 'b', 'c']
    arr.push(1, 2, 3)

    console.log(arr)
}

//taskFive()

//Задание 6. Дан массив [1, 2, 3]. Сформируйте из него массив [3, 2, 1]. 

function taskSix() {
    let arr = [1, 2, 3]
    arr.reverse()

    console.log(arr)
}

//taskSix()

// Задание 7. Дан массив [1, 2, 3]. Добавьте ему в начало элементы 4, 5, 6

function taskSeven() {
    let arr = [1, 2, 3]
    arr.unshift(4, 5, 6)

    console.log(arr)
}

//taskSeven()

//Задание 8. Дан массив ['js', 'css', 'jq']. Выведите на экран первый и последний элемент.

function taskEight() {
    let arr = ['js', 'css', 'jq']
    console.log(arr[0], arr[arr.length - 1])
}

//taskEight()

//Задание 9. Дан массив [1, 2, 3, 4, 5]. С помощью метода slice запишите в новый массив элементы [4, 5].
function taskNine() {
    let arr = [1, 2, 3, 4, 5]
    arr = arr.slice(-2)

    console.log(arr)
}

//taskNine()

//Задание 10. Дан массив [1, 2, 3, 4, 5]. С помощью метода splice преобразуйте его в [1, 2, 3, 'a', 'b', 'c', 4, 5].

function taskTen() {
    let arr =  [1, 2, 3, 4, 5]
    arr.splice(3, 0, 'a', 'b', 'c')
    console.log(arr)
}

//taskTen()

// Задание 11. Дан массив [3, 4, 1, 2, 7]. Отсортируйте его.

function taskEleven() {
    let arr = [3, 4, 1, 2, 7]
    console.log(arr.toSorted((a, b)=> a - b))

}
//taskEleven()

// Задание 12. Дан объект {js:'test', jq: 'hello', css: 'world'}. Получите массив его ключей. (используйте Object.keys)

function taskTwelve() {
    let obj = {
        js:'test',
        jq: 'hello',
        css: 'world'
    }

    console.log(Object.keys(obj))
}
//taskTwelve()

//Задание 13. Сформируйте случайный массив с числами от 0 до 20 используя Math.random() и Math.float(). С помощью метода includes проверьте, что в этом массиве есть число 5. Если есть - выведите 'да', а если нет - выведите 'нет'.

function taskThirhteen() {
    let arr = []
    for(let i = 0; i < 10; i++) {
        let elem = Math.floor(Math.random() * (20 - 0 + 1)) + 0
        arr.push(elem)
    }
    console.log(arr)

    if (arr.includes(5)) {
        console.log('да')
    } else {
        console.log('нет')
    }
}

//taskThirhteen()

//Задание 14. Сформируйте массив с случайными числами от -50 до +50. Запишите в новый массив только те числа, которые больше нуля и меньше 10-ти. Используйте для этого метод filter

function taskFourteen() {
    let arr = []
    for(let i = 0; i < 60; i++) {
        let elem = Math.floor(Math.random() * (50 - (-50) + 1)) + (-50)
        arr.push(elem)
    }

    let result_arr = arr.filter(elem => elem > 0 && elem < 10 )

    console.log(arr)
    console.log(result_arr)
}

//taskFourteen()

// Задание 15. Дан массив let arr = [23, 34, 22, 9, 11]. С помощью метода map получите новый массив, каждый элемент которого возведен в квадрат.

function taskFiveteen() {
    let arr = [23, 34, 22, 9, 11]
    console.log(arr.map(elem => elem ** 2))
}

//taskFiveteen()

// Задание 16. Создайте объект, в котором хранится Ваше имя в поле name и метод sayHello, при вызове которого выводится alert с приветствием «Привет, меня зовут ваше_имя». Продемонстрируйте вызов этого метода

function taskSixteen() {
    let obj = {
        name: 'Петя',
        sayHello: function() {
            alert(`Привет! Меня зовут ${this.name}`)
        } 
    }

    obj.sayHello()
}

//taskSixteen()

//Задание 17. Создайте объект, который хранит числа от 0 до 20. Добавьте метод, который проверяет, имеется ли переданное число в массиве. Если переданное число имеется, то метод должен его вернуть, в противном случае функция должна вывести сообщение об этом и добавить элемент в массив. Продемонстрируйте работу этого метода.

function taskSeventeen() {

    let arr = []
    for(let i = 0; i < 10; i++) {
        let elem = Math.floor(Math.random() * (20 - 0 + 1)) + 0
        arr.push(elem)
    }

    let obj = {
        array: arr,
        checkNum(num) {
            if (this.array.includes(num)) {
                return num
            }

            this.array.push(num)
        }
    }
    console.log(obj.checkNum(10))
    console.log(obj.array)
}

//taskSeventeen()

//Задание 18. Создайте функцию-конструтор, которая создает объект студента. Функция должна принимать Имя и Фамилию и иметь метод sayHello, который выводит приветствие вида «Привет, меня зовут Имя». Продемонстрируйте создание объектов и работу метода sayHello для каждого созданного объекта.

function taskNineteen() {

    function Student(name, surname) {
        this.name = name
        this.surname = surname

        this.sayHello = function() {
            console.log(`Привет, меня зовут ${this.name} ${this.surname}`)
        }
    }

    let student_one = new Student('Вася', 'Пупкин')
    student_one.sayHello()

}

//taskNineteen()