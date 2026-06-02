import { Shape } from "./Shape";
import { Circle } from "./Circle";
import { Rectangle } from "./Rectangle";

let shape = new Shape(10, 20);
let circle = new Circle(15, 25, 5);
let rectangle = new Rectangle(5, 10, 20, 30);

let shapes: Shape[] = [];

shapes.push(shape);
shapes.push(circle);
shapes.push(rectangle);

for(let shape of shapes) {
    console.log(shape.getInfo());
}
