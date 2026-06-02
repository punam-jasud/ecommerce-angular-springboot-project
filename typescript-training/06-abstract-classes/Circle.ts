import { Shape } from "./Shape";

export class Circle extends Shape {
    
    constructor(x: number, y: number, private _radius: number) {
        super(x, y);
    }

    public get radius(): number {
        return this._radius;
    }

    public set radius(radius: number) {
        this._radius = radius;
    }

    public getInfo(): string {
        return `${super.getInfo()}, radius=${this.radius}`;
    }

    calculateArea(): number {
        return Math.PI * this._radius * this._radius;
    }
}