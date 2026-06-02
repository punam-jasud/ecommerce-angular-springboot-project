import { Shape } from "./Shape";
import { Circle } from "./Circle";
import { Rectangle } from "./Rectangle";

let shape = new Shape(10, 20);
console.log(shape.getInfo());

let circle = new Circle(15, 25, 5);
console.log(circle.getInfo());

let rectangle = new Rectangle(5, 10, 20, 30);
console.log(rectangle.getInfo());