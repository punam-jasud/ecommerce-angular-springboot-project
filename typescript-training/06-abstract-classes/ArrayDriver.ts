import { Shape } from "./Shape";
import { Circle } from "./Circle";
import { Rectangle } from "./Rectangle";

let circle = new Circle(15, 25, 5);
let rectangle = new Rectangle(5, 10, 20, 30);

let shapes: Shape[] = [];

shapes.push(circle);
shapes.push(rectangle);

for(let shape of shapes) {
    console.log(shape.getInfo());
    console.log(`Area: ${shape.calculateArea()}`);
    console.log("-------------");
}
