import { build } from '../../util/input.js';
import { execute } from '../../util/process.js';
let inputs = build(import.meta.url); //let inputs = build(import.meta.url, ['example']);

const order = [ 'r', 'o', 'y', 'g', 'b', 'v'];
const rev   = [ 'r', 'v', 'b', 'g', 'y', 'o'];
const waypoints = {
    r: { r: 6, o: 1, y: 2, g: 3, b: 4, v: 5 },
    o: { r: 5, o: 6, y: 1, g: 2, b: 3, v: 4 },
    y: { r: 4, o: 5, y: 6, g: 1, b: 2, v: 3 },
    g: { r: 3, o: 4, y: 5, g: 6, b: 1, v: 2 },
    b: { r: 2, o: 3, y: 4, g: 5, b: 6, v: 1 },
    v: { r: 1, o: 2, y: 3, g: 4, b: 5, v: 6 },
}

function part1( data ){
    let program = data[0];
    let location = 'r';
    let distance = 0;
    for( let wp of program ){
        distance += waypoints[location][wp];
        location = wp;
    }
    return distance;
}

function part2( data ){
    let program = data[0];
    let location = 'r';
    let distance = 0;
    let codes  = { r: 0, o: 0, y: 0, g: 0, b: 0, v: 0 }
    let codeCount = 0;
    for( let wp of program){
        codes[wp] += 1;
        codeCount ++;
    }
    for( let wp of rev ){
        if( codes[wp] != 0){
            distance += waypoints[location][wp]; //cost to move to new wp
            location = wp;
            distance += waypoints[location][wp] * (codes[wp] - 1); //cost to repeat jump at same color
        }
    }
    return distance;
}

execute([part1, part2], inputs);
//[0.02ms]	Part1	Example: 37 
//[0.08ms]	Part1	Input: 3527 
//[0.08ms]	Part2	Example: 55 
//[0.13ms]	Part2	Input: 5851 