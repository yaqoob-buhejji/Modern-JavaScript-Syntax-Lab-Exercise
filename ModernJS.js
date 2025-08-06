console.log('hello')

//exc1
const nums = [13, 87, 2, 89, 12, 4, 90, 63];

const randomnumbers = nums.map((nums) =>{
    return `${nums * 2} numbers`
});
console.log(randomnumbers);
console.log("==================")
//exc2
const pizzaToppings = ['Pineapple', 'Olives', 'Anchovies'];
const [firstIngredient, secondIngredient] = pizzaToppings;
console.log(firstIngredient);
console.log(secondIngredient);

console.log(pizzaToppings[0]);
console.log(pizzaToppings[1]);


console.log("==================")

//exc3

const car = {
  make: 'Audi',
  model: 'Q5',
};

const {make,model} = car;

console.log(make);
console.log(model);


console.log("==================")

//exc4

const morePizzaToppings = ['Cheese', 'Sauce'];
const uncontroversialPizzaToppings = [...morePizzaToppings];

console.log(uncontroversialPizzaToppings)

console.log("==================")

//exc5

const anotherCar = {
  make: 'Toyota',
  model: 'RAV4',
};
const clonedObject = {...anotherCar};
console.log('Clone: ',clonedObject);

console.log("==================")

//exc6

const propertyname = 'age';
const userprofile = {
    [propertyname]:'4',
};

console.log(userprofile);

console.log("==================")
//exc7 in importing file

//exc8
function logMessage(noun = 'cat', adjective = 'orange') {
    console.log(`The ${noun} is ${adjective}`)
}

logMessage()

console.log("==================")
//exc9

const pizza = 'tasty';

let access = pizza > 'tasty' ? 'yuk' : 'yum';

console.log(access)

console.log("==================")

//exc10

const localLangConfig = null;

const lang=localLangConfig ||'en'
console.log(lang)

const savedUserTheme = null;
const theme = savedUserTheme || 'light'
console.log(theme)

console.log("==================")

//exc 11

const adventurer = {
  name: 'Alice',
};
console.log(adventurer.cat?.age)











