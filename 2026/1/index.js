import { build } from '../../util/input.js';
import { execute } from '../../util/process.js';
let inputs = build(import.meta.url); //let inputs = build(import.meta.url, ['example']);

function mult_ids( arr ) {
    return arr.reduce( (acc,cur) => acc * cur);
}

function part1( data ){
    let hash = {};
    data.forEach( datum => {
        if( datum in hash ) {
            hash[datum] = hash[datum] + 1;
        } else {
            hash[datum] = 1;
        }
    });
    const sorted = Object.entries(hash).toSorted( (a,b) => b[1] - a[1]);
    const mapped = sorted.slice( 0,3 ).map( _ => parseInt( _[0] ) );
    return mult_ids(mapped);
}

function part2( data ){
    let hash = {};
    data.forEach( datum => {
        hash[datum] = datum in hash ? hash[datum] + 1 : 1;
    });
    const sorted = Object.entries(hash).toSorted( (a,b) => a[1] - b[1]);
    const mapped = sorted.slice( 0,3 ).map( _ => parseInt( _[0] ) );
    return mult_ids(mapped);
}

execute([part1, part2], inputs);
//[0.08ms]	Part1	Example: 186276
//[0.21ms]	Part1	Input: 136963232
//[0.06ms]	Part2	Example: 193050
//[0.21ms]	Part2	Input: 482478000