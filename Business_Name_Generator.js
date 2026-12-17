let adj={
    0: "Crazy",
    1: "Amazing",
    2: "Fire"
}

let ShopeName={
    0: "Engine",
    1: "Food",
    2: "Garments"
}

let AnotherWord={
    0: "Bros",
    1: "Limited",
    2: "Hub"
}

function name(){
    let randomAdj=Math.floor(Math.random()*3);
    let randomShopeName=Math.floor(Math.random()*3);
    let randomAnotherWord=Math.floor(Math.random()*3);

    return adj[randomAdj]+" "+ShopeName[randomShopeName]+" "+AnotherWord[randomAnotherWord];
}

console.log(name());
    