const wardrobeItems=[
    {
        name: "Top",
        category: "tops",
        image: "images/tops/black%20cardigan.jpg",
        occasions:["college", "casual"]
    },

    {
        name: "Top 2",
        category: "tops",
        image: "images/tops/purple%20top.jpg",
        occasions:["college", "casual"]

    },

     {
        name: "Top 3",
        category: "tops",
        image: "images/tops/white%20top.jpg",
        occasions: ["fancy"]
    },

    {
        name: "jacket",
        category: "jackets",
        image:"images/jackets/black%20jacket.jpg",
        occasions:["college"]
    },

     {
        name: "cardigan",
        category: "jackets",
        image:"images/jackets/purple%20cardigan.jpg",
        occasions:["fancy"]
    },

    {
        name: "bottom",
        category: "bottoms",
        image:"images/bottoms/black%20pants.jpg",
        occasions:["college","casual"]
    },

    {
        name: "skirt",
        category: "bottoms",
        image:"images/bottoms/skirt.jpg",
        occasions:["fancy"]
    },

     {
        name: "shoe",
        category: "shoes",
        image:"images/shoes/grey%20boots.jpg",
        occasions:["college","casual"]
    },

    {
        name: "shoe 2",
        category: "shoes",
        image:"images/shoes/coach%20heels.jpg",
        occasions:["fancy"]
    },

       {
        name: "accessory",
        category: "accessories",
        image:"images/accessories/black%20bag.jpg",
        occasions:["casual", "fancy"]
    },

    {
        name: "accessory 2",
        category: "accessories",
        image:"images/accessories/college%20bag.jpg",
        occasions:["college"]
    }
];

console.log(wardrobeItems);

const generateButton=document.querySelector("#generate-button");
generateButton.addEventListener("click", function(){
    document.querySelector("#outfit-items").hidden=false;
    document.querySelector("#customize-button").hidden = false;
    
    const selectedOccasion=document.querySelector("#occasion").value;
    document.querySelector("#outfit-message").textContent= selectedOccasion+" outfit ready!";
    if(!document.querySelector("#lock-upper").checked){
    const upper= wardrobeItems.filter(item=> (item.category==="tops" || item.category==="jackets")&& item.occasions.includes(selectedOccasion));
    const randomUpperIndex=Math.floor(Math.random()*upper.length);
    const randomUpper=upper[randomUpperIndex];

    document.querySelector("#outfit-upper").src=randomUpper.image;
    }

    if(!document.querySelector("#lock-bottoms").checked){
    const bottoms=wardrobeItems.filter(item=> item.category==="bottoms"&& item.occasions.includes(selectedOccasion));
    const randomBottomIndex=Math.floor(Math.random()*bottoms.length);
    const randomBottom=bottoms[randomBottomIndex];

    document.querySelector("#outfit-bottom").src=randomBottom.image;
    }

    if(!document.querySelector("#lock-shoes").checked){
    const shoes=wardrobeItems.filter(item=> item.category==="shoes"&& item.occasions.includes(selectedOccasion));
    const randomShoesIndex=Math.floor(Math.random()*shoes.length);
    const randomShoes=shoes[randomShoesIndex];

    document.querySelector("#outfit-shoes").src=randomShoes.image;
    }

    if(!document.querySelector("#lock-accessory").checked){
    const accessories=wardrobeItems.filter(item=> item.category==="accessories"&& item.occasions.includes(selectedOccasion));
    const randomAccessoryIndex=Math.floor(Math.random()*accessories.length);
    const randomAccessory=accessories[randomAccessoryIndex];

    document.querySelector("#outfit-accessory").src=randomAccessory.image;
    }
});

const customizeButton=document.querySelector("#customize-button");
const customControls=document.querySelector("#custom-controls");

customizeButton.addEventListener("click", function(){
    customControls.hidden=!customControls.hidden;
});

const shuffleButton=document.querySelector("#shuffle-button");

shuffleButton.addEventListener("click", function(){
    const categoryToChange=document.querySelector("#change-category").value;
    const selectedOccasion=document.querySelector("#occasion").value;
    let matchingItems;

    if(categoryToChange==="upper"){
        matchingItems=wardrobeItems.filter(item=>
        (item.category==="tops"|| item.category==="jackets")&&item.occasions.includes(selectedOccasion)
        );
    }
    else{
        matchingItems=wardrobeItems.filter(item=>
            item.category===categoryToChange && item.occasions.includes(selectedOccasion)
        );
    }

    if(matchingItems.length===0){
        document.querySelector("#outfit-message").textContent="no matching item available ";
        return;
    }

    const randomIndex=Math.floor(Math.random()*matchingItems.length);
    const newItem=matchingItems[randomIndex];

    const previewIds={
        upper: "#outfit-upper",
        bottoms: "#outfit-bottom",
        shoes: "#outfit-shoes",
        accessories: "#outfit-accessory"
    };

    document.querySelector(previewIds[categoryToChange]).src=newItem.image;
});

const savedOutfitButton=document.querySelector("#save-outfit-button");
savedOutfitButton.addEventListener("click", function() {
    const savedOutfits=JSON.parse(localStorage.getItem("savedOutfits")) || [];

    const outfit={
        upper: document.querySelector("#outfit-upper").getAttribute("src"),
        accessory: document.querySelector("#outfit-accessory").getAttribute("src"),
        bottoms: document.querySelector("#outfit-bottom").getAttribute("src"),
        shoes: document.querySelector("#outfit-shoes").getAttribute("src"),
        occasion: document.querySelector("#occasion").value
    };

    savedOutfits.push(outfit);
    localStorage.setItem("savedOutfits",JSON.stringify(savedOutfits));
    displaySavedOutfits();
    
    document.querySelector("#outfit-message").textContent="outfit saved";
});

function displaySavedOutfits(){
    const savedOutfits=JSON.parse(localStorage.getItem("savedOutfits"))||[];
    const savedOutfitsList=document.querySelector("#saved-outfits-list");

    savedOutfitsList.textContent= "";

    savedOutfits.forEach(function (outfit, index){
        const card=document.createElement("div");
        const occasion=document.createElement("p");
        occasion.textContent=outfit.occasion+" outfit";
        card.appendChild(occasion);

        [outfit.upper, outfit.accessory, outfit.bottoms, outfit.shoes].forEach(function(imagePath){
            const image=document.createElement("img");
            image.src=imagePath;
            image.width=100;
            image.alt="saved outfit item";
            card.appendChild(image);
        });

        const removeButton=document.createElement("button");
        removeButton.textContent="Remove";
        card.appendChild(removeButton);

        removeButton.addEventListener("click", function(){
            savedOutfits.splice(index, 1);
            localStorage.setItem("savedOutfits", JSON.stringify(savedOutfits));
            displaySavedOutfits();
        })


        savedOutfitsList.appendChild(card);

    });
}
displaySavedOutfits();

function displayWardrobe(){
    const wardrobeList=document.querySelector("#wardrobe-list");
    wardrobeList.textContent="";

    const categories=["tops", "jackets", "bottoms", "shoes", "accessories"];

    categories.forEach(function(category){
        const heading=document.createElement("h3");
        heading.textContent=category;

        const items=wardrobeItems.filter(item=>item.category===category);

        wardrobeList.appendChild(heading);

        items.forEach(function(item){
            const image=document.createElement("img");
            image.src=item.image;
            image.width=180;
            image.alt=item.name;
            wardrobeList.appendChild(image);
        });
    });
}

displayWardrobe();