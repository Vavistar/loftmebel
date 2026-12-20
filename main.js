// const cur_pass = "0705";

// function pass(){
//     if (confirm("Вы Зейт?")){
//         if (prompt("Введите пароль") == cur_pass){
//             alert("Добро пожаловать, Зейт");
//         }
//         else{
//             alert("Пароль неверный");
//         }
//     }
//     else{
//         alert("В доступе отказано");
//     }
// }
// function change(elem){
//     alert("Кнопка нажата");
//     elem.innerHTML = "Проверка";
//     elem.style.background = "red";
// }
var hero = 1;
function hero_change(elem){
    if (hero != 3){
        hero != 1;
    } else {
        hero = 1;
    }
    switch (hero) {
        case 1:
            elem.style.backgroundImage = url('images/hero_img_1.png');
            console.log("Имг 1")
            break;
        case 2:
            elem.style.backgroundImage = url('images/hero_img_2.png');
            console.log("Имг 2")
            break;
        case 3:
            elem.style.backgroundImage = url('images/hero_img_3.png');
            console.log("Имг 3")
            break;
    }
}
function test(elem){
    console.log(elem.closest('.hero'));
    elem.closest('.hero').style.backgroundImage = url('images/hero_img_3.png');
}
function wish(elem){
    console.log(elem.style.fill)
    if (elem.style.fill == "black"){
        elem.style.fill = null
    } else {
        elem.style.fill = "black"
    }
}