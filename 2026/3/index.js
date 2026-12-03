import { build } from '../../util/input.js';
import { execute } from '../../util/process.js';
import { Grid } from '../../util/grid.js';
import Point from '../../util/point.js';

let inputs = build(import.meta.url); //let inputs = build(import.meta.url, ['example']);



function part1( data ){
    let set = new Set();
    let map = new Grid(data.length, data[0].length, data);
    for( let r = 0; r < map.rows; r++ ){
        for( let c = 0; c < map.cols; c++ ){

            //Every start point
            let start = map.nodes[r][c]; 
            console.log( `start: ${start}`)

            for( let i = map.cols -1; i > start.loc.c; i-- ){
                for( let j = map.rows -1; j > start.loc.c; j-- ){
                    let w = i - start.loc.r;
                    let l = j - start.loc.c;
                    if( l != w ) continue; //not square
                    
                    let c1 = map.nodes[start.loc.r][start.loc.c];
                    let c2 = map.nodes[start.loc.r+j][start.loc.c];
                    let c3 = map.nodes[start.loc.r+j][start.loc.c+i];
                    let c4 = map.nodes[start.loc.r][start.loc.c+i];
                    console.log( `${c1.value},${c2.value},${c3.value},${c4.value}` )
                    if( c1.value == '#' && c2.value == '#' && c3.value == '#' && c4.value == '#' ){
                        set.add( `${c1.value},${c2.value},${c3.value},${c4.value}`)
                    }
                    
                }   
            }


        }
    }
    return set.size;
}

function part2( data ){
    return 0;
}

execute([part1, part2], inputs);