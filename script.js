const graph={

A:{B:4,C:2},

B:{A:4,C:1,D:5},

C:{A:2,B:1,D:8},

D:{B:5,C:8,E:2,F:6},

E:{D:2},

F:{D:6}

};


function dijkstra(start,end){

let distances={};

let previous={};

let visited=[];

for(let node in graph){

distances[node]=Infinity;

previous[node]=null;

}

distances[start]=0;


while(

visited.length<
Object.keys(graph).length

){

let current=null;

for(let node in distances){

if(

!visited.includes(node)

&&

(current===null ||

distances[node]
<
distances[current])

){

current=node;

}

}

visited.push(current);


for(let neighbor in graph[current]){

let newDistance=

distances[current]

+

graph[current][neighbor];

if(

newDistance

<

distances[neighbor]

){

distances[neighbor]=newDistance;

previous[neighbor]=current;

}

}

}

let path=[];

let current=end;

while(current){

path.unshift(current);

current=previous[current];

}

return{

path:path,
distance:distances[end]

};

}



function findPath(){

let source=

document.getElementById("source").value;

let destination=

document.getElementById("destination").value;


let result=

dijkstra(
source,
destination
);

document.getElementById(
"path"
).innerText=

result.path.join(" → ");


document.getElementById(
"distance"
).innerText=

result.distance+" km";


document.getElementById(
"time"
).innerText=

Math.round(
(result.distance/40)*60
)

+" min";


document
.querySelectorAll(".node")
.forEach(node=>{

node.classList.remove(
"selected"
);

});


result.path.forEach(node=>{

document
.getElementById(node)
.classList.add(
"selected"
);

});

}