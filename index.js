function task1(){
    function sumtwo(arr){
        let newarr = arr.map(num => num + 2);  
        alert("Результат: " + newarr.join(', '));
    }
    let input = prompt("Введите числа через запятую (например: 1,2,3,4,5)");
    if(input){
        let arr = input.split(',')
        .map(item => item.trim())  
        .map(Number)  
        sumtwo(arr);
    }
    else{
        alert("вы ничего не ввели");
    }
}

function task2(){
    let arr = ["яблоко", "банан", "киви", "ананас"]
    let resalt = arr.filter(num => num.length > 5);
    alert(resalt);
}



function task3() {
    let nums = [10, 20, 30, 40];
    const sum = nums.reduce((acc, n) => {
        return acc + n;
    }, 0);

    const sr = sum / nums.length;

    alert("Среднее арифметическое: " + sr);
}