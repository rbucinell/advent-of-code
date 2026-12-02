import { build } from '../../util/input.js';
import { execute } from '../../util/process.js';
let inputs = build(import.meta.url); //let inputs = build(import.meta.url, ['example']);

//const waypoints = [ 'r', 'o', 'y', 'g', 'b', 'v'];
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
    return 0;
}

execute([part1, part2], inputs);