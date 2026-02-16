alert("Вас успешно перекинуло на другую страницу");

// Ввод трёх чисел
var firstNumber = +prompt("Введите первое число");
var secondNumber = +prompt("Введите второе число");
var thirdNumber = +prompt("Введите третье число");

// Проверяем, какое число среднее
var middleNumber;

if ((firstNumber > secondNumber && firstNumber < thirdNumber) || 
    (firstNumber < secondNumber && firstNumber > thirdNumber)) {
    middleNumber = firstNumber;
} else if ((secondNumber > firstNumber && secondNumber < thirdNumber) || 
           (secondNumber < firstNumber && secondNumber > thirdNumber)) {
    middleNumber = secondNumber;
} else {
    middleNumber = thirdNumber;
}

alert("Среднее число: " + middleNumber);

alert("Это конец домашнего задания.");
