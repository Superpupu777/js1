var age = +prompt("Please enter your age:");

if (age >= 0 && age <= 18) {
    alert("Вы еще молоды, Вам нужно учиться");
} else if (age > 18 && age <= 50) {
    alert("Вам нужно работать");
} else if (age > 50 && age <= 59) {
    alert("Вам скоро на пенсию");
} else if (age > 59 && age <= 100) {
    alert("Вы пенсионер");
}


setTimeout(function() {
    alert("Вас сейчас перекинет на другую страницу");

    setTimeout(function() {
        window.open("page2.html", "_blanket"); 
    }, 5000);

}, 5000);
