//for loop  in typescript
for(let i=0;i<5;i++){
    console.log("Value of i : ",i); 
}

for(let i=0;i<10;i++){
    if(i===5) continue;
    if(i===8) break;
    console.log("Value of i : ",i); 
}

let j:number;
for(j=100;j>0;j-=2){
    if(j%10===0) {
        if(j===50 ||j===30 || j===20 || j==70)continue;
        if(j==10)break;
    console.log("Value of j : ",j);
}
}console.log("End of for loop",j);

