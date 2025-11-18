import "./style.css";

import beefSteakImg from "./images/beef-steak.jpg";
import burgerImg from "./images/burger.jpg";
import cookedFishImg from "./images/cooked-fish.jpg";
import eggSteakImg from "./images/egg-steak.jpg";
import noodlesEggsImg from './images/noodles-eggs.jpg';
import pizzaImg from "./images/pizza.jpg";
import roastedChickenImg from "./images/roasted-chicken.jpg";
import sandwhichImg from "./images/sandwhich.jpg";
import cartoonBurger from "./images/cartoon-burger.svg";

const body = document.querySelector("body");

const header = document.createElement("header");
body.append(header);
header.classList.add("header");

const content = document.createElement("div");
        content.classList.add("content");



const contentBg = document.createElement("div");
contentBg.classList.add("content-bg");
body.append(contentBg);
contentBg.append(content);



const [home , menu , contact] = ["home" , "menu" , "contact"].map(cls=>{
    const btn = document.createElement("button");
    btn.classList.add(cls);
    btn.textContent = (cls.toUpperCase());
    header.append(btn);
    return btn;
})


const clearContent = ()=>{
    content.innerHTML = "";

}


home.addEventListener("click",()=>{
clearContent();
displayHome();

})



menu.addEventListener("click",()=>{
    clearContent();
    displayMenu();
    
})

contact.addEventListener("click" , ()=>{
    clearContent();
    displayContact();
})

let myItems = [];

class Item {
    constructor(image , title , details , price){
        this.image = image ;
        this.title = title ;
        this.details = details ;
        this.price = price ;
    }
}

class contactData{
    constructor(heading , details , punchLine){
        this.heading = heading;
        this.details = details;
        this.punchLine = punchLine;

    }
}

const contactLibrary = [];

const addContact = (...contacts)=>{
 contactLibrary.push(...contacts)
}

const addItem = (... items)=>{
    myItems.push(... items);
}

const displayMenu = ()=>{

    const itemsContent = document.createElement("div");
      itemsContent.classList.add("items-content");

      
    
    myItems.forEach((item)=>{
        
        

        const itemCard = document.createElement("div");
        const itemImgWrapper = document.createElement("div");
        const itemImage = document.createElement("img")
  
        itemCard.classList.add("item-card")
        itemImgWrapper.classList.add("item-image-wrapper");
        itemImage.classList.add("item-image");


        const [itemTitle , itemDetails ,itemPrice] = 
            ["item-title" , "item-details" , "item-price"].map(cls=>{
            const itemText = document.createElement("p");
            itemText.classList.add(cls);
            return itemText;
        })

        itemImage.src = item.image;
        itemTitle.textContent  = item.title;
        itemDetails.textContent = item.details;
        itemPrice.textContent = item.price;



        content.append(itemsContent);
        itemsContent.append(itemCard);
        itemCard.append(itemImgWrapper , itemTitle , itemDetails , itemPrice);
        itemImgWrapper.append(itemImage);
        
      
    })
}

let beefSteak = new Item (beefSteakImg , "Beef Steak" , "Grilled to Perfection" , "Rs 2900");
let burger  = new Item (burgerImg , "Burger" , "Juicy beef patty" , "Rs 1020" );
let cookedFish = new Item (cookedFishImg , "Cooked Fish" , "Pan-fried with leamon Juice" , "Rs 1500");
let eggSteak = new Item (eggSteakImg , "Egg & Steak" , "Steak with sunside egg" , "Rs 3200");
let noodles = new Item (noodlesEggsImg , "Noodles with eggs" , "Stir-fried noodles" , "Rs 550");
let pizza = new Item (pizzaImg , "Pizza" , "Cheesy pizza with sause" , "Rs 2400");
let roastedChicken = new Item (roastedChickenImg , "Roasted Chicken" , "Whole Chicken with herbs" , "Rs 1600");
let sandwhich = new Item (sandwhichImg , "Sandwhich" , "Fresh sandwhich with beef " , "Rs 490");


addItem(beefSteak , burger , cookedFish , eggSteak , noodles , pizza , roastedChicken , sandwhich);

const displayHome = ()=>{
    
    const [homeContent ,homeLeft , homeRight ] = ["home-content" , "home-left" ,"home-right"].map(cls=>{
        const div = document.createElement("div");
        div.classList.add(cls);
        return div;
    })



    const burgerLogo = document.createElement("img");
    burgerLogo.classList.add("burger-logo");
    burgerLogo.src = cartoonBurger;

    burgerLogo.addEventListener("click" , ()=>{
        clearContent();
        displayMenu();
    })
    

    const homeHeading = document.createElement("h1");
    const headingDetails = document.createElement("p");

    homeHeading.classList.add("home-heading");
    headingDetails.classList.add("heading-details");

    homeHeading.innerHTML = "Savor the flavor.<br> Celebrate the moment.";
    headingDetails.innerHTML = "Fresh ingredients.<br> Bold tastes.<br> Vibrant dishes crafted just for you."

    content.append(homeContent);
    homeContent.append(homeLeft , homeRight);
    homeLeft.append(homeHeading , headingDetails);
    homeRight.append( burgerLogo);

}


let phoneData = new contactData("Call Us" , "(012) 3456-789" , "Reservations & Takeaway");
let locationData = new contactData("Visit Us" , "Peshawar , KPK" , "Open for dine-in & takeaway");
let hoursData = new contactData("Opening Hours" , "12 AM - 12 PM" , "Kitchen closes at 11:30 pm") ;

addContact(phoneData , locationData , hoursData);

const displayContact  = ()=>{

    const contactContent = document.createElement("div");
     contactContent.classList.add("contact-content");

    contactLibrary.forEach((contact)=>{
        const contactCard = document.createElement("div")
        contactCard.classList.add("contact-card");
        
        const contactName = document.createElement("h3");
         contactName.classList.add("contact-name");
        
        const contactDetail = document.createElement("p");
         contactDetail.classList.add("contact-detail");

        const contactPunchline = document.createElement("p");
         contactPunchline.classList.add("contact-punchline");


        contactName.innerText = contact.heading;
        contactDetail.innerText = contact.details;
        contactPunchline.innerText = contact.punchLine;

        contactContent.append(contactCard);
        contactCard.append(contactName , contactDetail , contactPunchline);
    })
    content.append(contactContent);
    

    
    
}

displayHome();

