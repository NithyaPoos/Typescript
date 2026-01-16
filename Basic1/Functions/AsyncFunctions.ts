//async function in TypeScript
async function fetchData():Promise<string>{
    //simulating a delay using setTimeout wrapped in a Promise  
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve("Data fetched successfully!");
        },2000);
    });

}
//calling the async function
fetchData().then((data)=>{
    console.log(data);
}).catch((error)=>{
    console.error("Error: ",error);
}); 
//using async/await
async function displayData(){
    try{
        const data=await fetchData();
        console.log("Using async/await: ",data);
    }catch(error){
        console.error("Error: ",error);
    }
}
displayData();      
//async function with error handling
async function fetchWithErrorHandling():Promise<string>{
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            const success=false; //simulating an error                  
            if(success){
                resolve("Data fetched successfully!");
            }else{
                reject("Failed to fetch data.");
            }
        },2000);
    });
}
//calling the async function with error handling
fetchWithErrorHandling().then((data)=>{
    console.log(data);
}).catch((error)=>{
    console.error("Error: ",error);
});