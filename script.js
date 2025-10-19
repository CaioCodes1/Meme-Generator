const memes=()=>{
    fetch("https://meme-api.com/gimme")
    .then((data)=>data.json())
    .then((data_val)=>{
        const u_data=data_val.url;
        document.getElementById("img").src=u_data;

    });
}


memes();


function Share() {
    if(navigator.Share !==undefined){
        navigator
        .Share({
            title:"Memes Generator",
            text:"Memes Generator",
            url:"u_data",
        })
        
        .then(()=>console.log("Sucessful share"))
        .catch((error)=>console.log("Error", error))
    }
    else {
        alert("O compartilhamento só funciona em celulares com navegador compatível.");
    }
    }
    const nextfun= ()=>{
        memes();
    }