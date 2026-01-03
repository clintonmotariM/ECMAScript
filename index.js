const $ = require('jquery');
window.$ = $;

function myFunction() {
    console.log('This is my function.');
}
myFunction();
var x = 10;
var y = 20;
var z = x + y;
console.log('The sum of x and y is: ' + z);
document.write(z);
console.log(Z);


var like = true;
var youlikemeat = true;
var myNum =10;
if (myNum > 5) {
    console.log('myNum is greater than 5');
} else {
    console.log('myNum is not greater than 5');
}
if (youLikeMeat) {
    console.log('You like meat!');
}else {
    console.log('You do not like meat.');
}


var myAge = 25;
if (myAge >= 18) {
    console.log('You are an adult.');
} else if (myAge >= 13) {
    console.log('You are a minor.');
} else if (myAge < 13) {
    console.log('You are a child.');
}else {
    console.log('Invalid age.');
}


var j = 90;
j <= 100 ? console.log('j is less than or equal to 100') : console.log('j is greater than 100'); 


var myAge = 30;
if (myAge >= 18 && myAge <= 65) {
    console.log('You are eligible to work.');
} else {
    console.log('You are not eligible to work.');
}
if (myAge < 18 || myAge > 65) {
    console.log('You are not eligible to work.');
} else {
    console.log('You are eligible to work.');
}

 
var age = 5;
while (age < 18) {
    console.log('You are a minor.');
    age++;
}
document.write('You are now: ' + age);


for (ager = 5; ager < 18; age++) {
    console.log('your are now: ' + age);
}


var links =document.getElementsByTagName('a');
for (i = 1; i < links.length; i++) {
    console.log('this is link number' + i);
}
console.log('The total number of links is: ' + links.length);
document.write('all links are now looped');


for (i = 0 ; i < 5; i++) {
    if (i === 2 || i === 3) {
        continue;
    } 
    console.log(i);
    if (i === 4) {
        break;
        
    }
}
console.log('Loop ended.');


var links = document.getElementsByTagName('a');
for (i = 0; i < links.length; i++) {
    links[i].className = "link"  + i;
}


function getAverage ( a, b, c) {
    var total = a + b + c;
    var average = total / 3;
    console.log('The average is: ' + average);
    console.log('The total is: ' + total);
}
getAverage(10, 20, 30);
var myResult = getAverage(15, 25, 35);
console.log("The average is" + myResult);

function localResult() {
    console.log(
    'This is a local result.'
    );
}
logResult();

var myArray = [ ];
myArray[0] = 'Apple';
myArray[1] = 'Banana';  
myArray[2] = true;
myArray[3] = 42;
myArray[4] = 'Date';
myArray
var myArray2 = ['Cherry', 'Grapes', 'Mango', 100, false];
var myArray3 = new Array('Orange', 'Pineapple', 'Strawberry', 200, true);
var myArray4 = new Array(5);
myArray2.reverse();
console.log('The first fruit is: ' + myArray[0]);
console.log('The second fruit is: ' + myArray[1]);
console.log('The third fruit is: ' + myArray[2]);
document.write('All fruits are listed.');
myArray2.length;
myArray2.sort();
myArray2.reduce();

var myNumber = 7.25;
var myRoundedNumber = Math.round(myNumber);
var myFloorNumber = Math.floor(myNumber);
console.log('The floor number is: ' + myFloorNumber);
var myCeilNumber = Math.ceil(myNumber);
console.log(typeof myRoundedNumber);
console.log('The rounded number is: ' + myRoundedNumber);
var myMin = Math.min(5, 10, 2, 8);
var myMax = Math.max(5, 10, 2, 8);
console.log('The minimum number is: ' + myMin);
console.log('The maximum number is: ' + myMax);
var myRandomNumber = Math.random();
console.log('The random number is: ' + myRandomNumber);
var myRandomBetween1And10 = Math.floor(Math.random() * 10) + 1;
console.log('Random number between 1 and 10: ' + myRandomBetween1And10);

var a = 5;
var b = 10;
var c = 'bro';
if (isNaN(a)) {
    console.log('a is not a number');
} else {
    console.log('The meaning of life is' + (a + b));
}
if (!isNaN(c)) {
    console.log('Thats not even a number');
} else {
    console.log('c is a number');
}
console.log(a == c);  
console.log(a === c); 
console.log(a != b);  
console.log(a !== c); 
console.log(a < b);   
console.log(a <= c);  
console.log(b > a);   
console.log(b >= a);
console.log(a + b);  
console.log(b - a);  
console.log(a * b);


var myString = "Hello, JavaScript!";
console.log('The length of the string is: ' + myString.length);
console.log('Character at index 7 is: ' + myString.charAt(7));
console.log('Index of "JavaScript" is: ' + myString.indexOf('JavaScript'));
var newString = myString.replace('JavaScript', 'World');
console.log('New string: ' + newString);
var upperCaseString = myString.toUpperCase();
console.log('Uppercase string: ' + upperCaseString);
var lowerCaseString = myString.toLowerCase();
console.log('Lowercase string: ' + lowerCaseString);
var subString = myString.substring(0, 5);
console.log('Substring (0-5): ' + subString);
if (myString.includes('Hello')) {
    console.log('The string contains "Hello"');
}
if (myString.indexOf('Java') !== -1) {
    console.log('The string contains "Java"');
}
console.log(toLocaleUpperCase.myString === newString.toLocaleUpperCase);

var date = new Date();
console.log('Current date and time: ' + date);
var currentYear = date.getFullYear();
var currentMonth = date.getMonth() + 1; 
var currentDay = date.getDate();
console.log('Current Year: ' + currentYear);
console.log('Current Month: ' + currentMonth);
console.log('Current Day: ' + currentDay);
var currentHours = date.getHours();
var currentMinutes = date.getMinutes();
var currentSeconds = date.getSeconds();
console.log('Current Time: ' + currentHours + ':' + currentMinutes + ':' + currentSeconds);
var specificDate = new Date('2023-01-01T00:00:00');
console.log('Specific Date: ' + specificDate);
specificDate.setFullYear(2024);
console.log('Updated Specific Date: ' + specificDate);

var str = "Hello, World!";
var str2 = str.slice(0, 5);
console.log('Sliced string: ' + str2);
var str3 = str.split(", ");
console.log('Split string: ' + str3);
var str4 = str.trim();
console.log('Trimmed string: ' + str4);
var tag =  "meat, veggies, fruit";
var tags = tag.split(", ");
console.log('Tags: ' + tags);


var myCar = new Car();
myCar = 'Honda Civic 2022';
myCar.length;
function Car() {
    this.make = 'Toyota';
    this.model = 'Camry';
    this.year = 2020;
    this.start = function() {
        console.log('Car started');
    };
}
myCar.start();
console.log('Car make: ' + myCar.make);
console.log('Car model: ' + myCar.model);
console.log('Car year: ' + myCar.year);
myCar.topSpeed(30);
Car.prototype.topSpeed = function(speed) {
    console.log('Top speed is: ' + speed + ' mph');
}


var myArray = new Array();
myArray[0] = 'First Element';
myArray[1] = 'Second Element';
myArray[2] = 'Third Element';
var myCar = new Object();
myCar.maxSpeed = 200;
myCar.driver = 'John Doe';
console.log(myCar.driver);
myString.length;
myCar.drive = function() {
    console.log('now driving');
};
myCar.drive();
var myCar2 = {
        maxSpeed: 150,
        driver: 'Jane Smith', 
        drive: function() {
        console.log('Driving the car');
    },
    test: function() {
    console.log(this);
    },
    logDriver: function() {
        console.log('Driver name is ' + this.driver);
    }
};
myCar2.test();
myCar2.logDriver();

var myCar3 = {
    maxSpeed: 180,
    driver: 'Mike Johnson',
    drive: function (speed, time) {
        console.log(speed * time);
        console
    }
};
myArray3.drive(120, 1.5);
console.log(myCar2.driver);
myCar2.drive = function(speed, time) {
    distance = (speed * time);
    console.log(speed * time);
    console.log('Driving at ' + speed + ' km/h for ' + time + ' hours');
},
console.log(myCar2.maxSpeed);
myCar2.drive(100, 2);
console.log('Total distance: ' + distance + ' km');
console.log('Array length: ' + myArray.length);
myArray.pop();
console.log('Array after pop: ' + myArray);
myArray.push('New Element');
console.log('Array after push: ' + myArray);
myArray.shift();
console.log('Array after shift: ' + myArray);
myArray.unshift('Added Element');
console.log('Array after unshift: ' + myArray);


var myCar6 = {
        maxSpeed: 150,
        driver: 'Jane Smith', 
        drive: function() {
        console.log('Driving the car');
    },
    test: function() {
    console.log(this);
    },
    logDriver: function() {
        console.log('Driver name is ' + this.driver);
    }
};
var myCar7 = {
        maxSpeed: 150,
        driver: 'Jane Smith', 
        drive: function() {
        console.log('Driving the car');
    },
    test: function() {
    console.log(this);
    },
    logDriver: function() {
        console.log('Driver name is ' + this.driver);
    }
};


// CONSTRUCTION FUNCTION
var Car = function(maxSpeed, driver) {
    this.maxSpeed = maxSpeed;
    this.driver = driver;
    this.drive = function(speed, time) {
        console.log(speed * time);
    },
    this.logDriver = function() {
        console.log('Driver name is ' + this.driver);
    }
};
var myCars = new Car(180, 'Mike Johnson');
var myCars2 = new Car(200, 'Emily Davis');
console.log(myCars.driver);
console.log(myCars2.maxSpeed);
myCars.drive(120, 1.5);
myCars2.logDriver();


var myDate = new Date();
console.log('Current date and time: ' + myDate);
var myDate2 = new Date('2023-01-01T00:00:00');
var myPastDate = new Date('2000-05-15T12:30:00');
console.log('Specific Date: ' + myDate2);
console.log('Past Date: ' + myPastDate);
myDate2.setFullYear(2024);
console.log('Updated Specific Date: ' + myDate2);
var year = myDate.getFullYear();
var month = myDate.getMonth() + 1; 
var day = myDate.getDate();
console.log('Current Year, month, day: ' + year + ', ' + month + ', ' + day);
var hours = myDate.getHours();
var minutes = myDate.getMinutes();
var seconds = myDate.getSeconds();
console.log('Current Time: ' + hours + ':' + minutes + ':' + seconds);


var birthDate = new Date(1985, 0, 15, 11, 25);
console.log(birthDate.getFullYear(), birthDate.getDate(), birthDate.getMonth());
if (birthDate.getTime() == birthDate2.getTime()) {
    console.log('Birthdays are the same');
} else {
    console.log('Birthdays are different');
}

// WHAT IS TEH DOM document object model
// the dom is an application programing interface api for html and xml documents
document.getElementsByClassName("content");
var myContentDivs = document.getElementsByClassName("content");
console.log(myContentDivs);
var myH2 = myContentDivs[1].getElementsByTagName("h2");
myH2[0].style.color = "blue";
myH2[0].style.backgroundColor = "lightgray";
myH2[0].innerHTML = "Updated Heading 2";
myH2[0].innerHTML = 'you have updated heading 2';
document.getElementById('page-title').innerHTML = 'New Page Title';


var myBody = document.getElementsByTagName('body')[0];
myBody.style.backgroundColor = '#f0f0f0';
var myParagraphs = document.getElementsByTagName('p');
myBody[0].innerHTML = '<p>This is a new paragraph added to the body.</p>';
// text content method
var myTitle = document.getElementById('page-title');
myTitle.textContent = 'Text Content Title';
console.log(myTitle.textContent);
console.log(myTitle.textContent)


// CHANGIN ELEMENT ATTRIBUTES
var link = document.getElementById('content');
link.getAttribute('href');
link.getAttribute('class');
link.setAttribute('href', 'https://www.example.com');
link.setAttribute('target', '_blank');
console.log(link.getAttribute('href'));
console.log(link.getAttribute('target'));
link.className;
link.className = 'ninja';
link.style;

var titel = document.getElementById('page-title');  
titel.setAttribute('style', 'left: 100px; color: red; font-size: 24px;');
titel.setAttribute('style', 'position: relative; left: 100px; color: red; font-size: 24px;');
titel.style.left = '100px';
titel.style.color = 'red';
titel.style.fontSize = '24px';
console.log(titel.style.left);
console.log(titel.style.color);
console.log(titel.style.fontSize);


// ADDING AND REMOVING ELEMENTS TO THE DOM
var newDiv = document.createElement('div');
var newA = document.createElement('li');
var menu = document.getElementById('menu-nav').getElementsByTagName('ul')[0];
menu.appendChild(newA);
newA.innerHTML = 'Blog';
newDiv.appendChild(newA);
menu.insertBefore(newA, menu.getElementsByTagName('li')[1]);
var parent = document.getElementById('menu-nav').getElementsByTagName('ul')[0];
var child = parent.getElementsByTagName('li')[2];
parent.removeChild(child);
console.log('Removed the third menu item.');
var removed = parent.removeChild(child);
parent.appendChild(removed);


//  EVENTS
alert('Welcome to the site!');
var title = document.getElementById('page-title');
title.onclick = function() {
    alert('You clicked the title!');
};
title.onmouseover = function() {
    title.style.color = 'green';
};
title.onmouseout = function() {
    title.style.color = 'black';
};


// WINDOW ON LOAD EVENT
function setUpEvents () {

}
// transitions
var content = document.getElementsByClassName('content');
var button = document.getElementById('show-more');
button.onclick = function() {
    if (content.className == "open") {
        content.className = "";
        button.innerHTML = "Show more";
    } else {
        content.className = "open";
        button.innerHTML = "Show less";
    }
};
window.onload = function() {
    setUpEvents
};

// timers
var myMessage = document.getElementById('message');
function showMessege() {
    myMessage.className = 'show';
}
setTimeout(showMessege, 3000);
var colorChanger = document.getElementById('colour-change');
var colours = ['red', 'blue']
var counter = 0;
function changeColour(){
    if (counter >= colours.length) {
        counter = 0;
    }
    colorChanger.style.background = colours[counter];
    counter++;
}
var myTimer = setInterval(changeColour, 3000);
colorChanger.onclick = function () {
    clearInterval(myTimer)
    colorChanger.innerHTML = 'timer stoped';
}

//  ACCESSING FORM ELEMENTS
document.forms.myforms;
myForm.name;
myForm.name.value;
myForm.name.onfocus = function () {
    myForm.name.style.border = '4px solid pink';   
}
// FORM VALIDATION
var myForm = document.forms.myForm;
var message = document.getElementById('message');
myform.onsubmit = function () {
    if (myForm.name.value == '') {
        message.innerHTML = 'Please enter a name'
    } else {
        message.innerHTML = "";
        return true;
    }
};


// java script libraries
var myPara = document.getElementById('content').getElementsByTagName('p')[5];
var mypara2 = $("#content p;last-child");
myPara2.addClass('test');
myPara2.removeClass('test');
myPara2.fadeOut();
myPara2.fadeIn();