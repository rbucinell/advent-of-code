import { build } from '../../util/input.js';
import { execute } from '../../util/process.js';
let inputs = build(import.meta.url); //let inputs = build(import.meta.url, ['example']);

function mult_ids( arr ) {
    return arr.reduce( (acc,cur) => acc * cur);
}

let hash = {};

function part1( data ){
    hash = {};
    data.forEach( datum => {
        if( datum in hash ) {
            hash[datum] = hash[datum] + 1;
        } else {
            hash[datum] = 1;
        }
    });
    const sorted = Object.entries(hash).toSorted( (a,b) => b[1] - a[1]);
    const mapped = sorted.slice( 0,3 ).map( _ => parseInt(_[0]) );
    return mult_ids(mapped);
}

function part2( data ){
    return 0;
}

execute([part1, part2], inputs);
//[0.07ms]	Part1	Example: 186276 
//[0.19ms]	Part1	Input: 136963232 