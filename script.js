7.7.1 (1 вариант)
const person = {
  name: `Oksana`,
  age: `41`
};
function printInfo () {
  console.log (`Name: ${this.name}, Age: ${this.age}`);
}
printInfo.call (person); 

//7.7.1 (2 вариант)
const personTwo = {
  name: `Oksana`,
  age: `41`
};

function printInfo(name, age) {
  console.log(`Name: ${name}, Age: ${age}`);
}
printInfo.call(null, personTwo.name, personTwo.age);

//7.7.2
function calculate (a, b, operator) {
  switch (operator) {
    case `+`:
      return a + b;
    case `-`:
      return a - b;
    case `*`:
      return a * b;
    case `/`:
      if (b === 0) {
        console.log (`На ноль делить нельзя`);
        return undefined;
      }
      return a / b;
    default:
      console.log (`Неизвестный оператор`)
  }
}
const numbers = [2, 3, "+"];
const result = calculate.apply(null, numbers);
console.log (result);

//7.7.3
const fullData = [
  {name: `Oksana Gutsevich`, age: 40},
  {name: `Ivan Ivanov`, age: 17},
  {name: `Ivan Petrov`, age: 18},
  {name: `Petr Ivanov`, age: 16},
]
const filteredData = fullData.filter (user => user.age >= 18);
console.log (filteredData);
const filteredName = filteredData.map (users=> users.name);
console.log (filteredName);

//7.7.4
const person = {
  firstName: `Oksana` ,
  lastName: `Gutsevich`
}; 

function setFullName () {
  this.fullName = `${this.firstName} ${this.lastName}`;
};
setFullName.call(person);
console.log(person);

const secondPerson = {
  firstName: `John`,
  lastName: `Smith`
}; 

const setPersonFullName = setFullName.bind(secondPerson);
setPersonFullName();
console.log(secondPerson);

//7.7.5
function myNumbers(array, func) {
  const result = [];
  for (let i = 0; i < array.length; i++) {
    if (func(array[i], result)) {
      result.push(array[i]);
    }
  }
  return result;
}

function isUnique(item, existingArray) {
  return !existingArray.includes(item);
}

const numbers = [1, 10, 1, 5, 20, 20, 1, 100, 99, 6, 5, 1];

const uniqueNumbers = myNumbers(numbers, isUnique);

const sortedUnique = uniqueNumbers.sort((a, b) => a - b);

console.log(sortedUnique);
