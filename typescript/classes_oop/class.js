"use strict";
class Car {
    make;
    model;
    year;
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    getInfo() {
        return `${this.make} ${this.model} was made in ${this.year}`;
    }
}
let myCar = new Car("bmw", "x5", 2025);
console.log(myCar.getInfo());
let yourCar = new Car("Toyota", "v8", 2020);
console.log(yourCar.getInfo());
console.log(yourCar.make);
