"use strict";
var Direction;
(function (Direction) {
    Direction[Direction["Up"] = 0] = "Up";
    Direction[Direction["Down"] = 1] = "Down";
    Direction[Direction["Left"] = 2] = "Left";
    Direction[Direction["Right"] = 3] = "Right";
})(Direction || (Direction = {}));
var Weekends;
(function (Weekends) {
    Weekends[Weekends["Saturday"] = 0] = "Saturday";
    Weekends[Weekends["Sunday"] = 1] = "Sunday";
})(Weekends || (Weekends = {}));
let dir = Direction.Up;
let dir1 = Direction.Down;
console.log(dir); // 0 
console.log(dir1); // 1
console.log(Weekends.Saturday.toString());
