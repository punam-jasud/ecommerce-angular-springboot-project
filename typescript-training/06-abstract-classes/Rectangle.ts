import { Shape } from "./Shape";

export class Rectangle extends Shape {
    
    constructor(x: number, y: number, private _width: number, private _length: number) {
        super(x, y);
    }   

    public get width(): number {
        return this._width;
    }       

    public set width(width: number) {
        this._width = width;
    }   

    public get length(): number {
        return this._length;
    }   

    public set length(length: number) {
        this._length = length;
    }   

    public getInfo(): string {
        return `${super.getInfo()}, width=${this.width}, length=${this.length}`;
    } 
    
    calculateArea(): number {
        return this._width * this._length;
    }
}