function Year(){
    let year = document.getElementsByTagName('input')[0] .value;
    let li = document.createElement('li');
    let current = 2017;
    let result1 = current - year;
    li.textContent = 'Your age is ' + result1;
    document.querySelector('ul').appendChild(li);
}