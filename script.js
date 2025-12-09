// const apiKey="-v-eW3evUXs-UjZWjeOt6pEtt3HUiHj1IkO-Ibm3TY4"

// const formEl=document.querySelector("form");
// const inputEl=document.getElementById('search');
// const btnEl=document.getElementById('btn');
// const imageContainer=document.querySelector('.Search-Result');
// const showMoreBtn=document.getElementById('show-more-button');


// let inputData="";
// let page=1;

//  async function searchImages(){
//     inputData=inputEl.value;
//     const url=`https://api.unsplash.com/search/photos?page=${page}&query=${inputData}&client_id=${apiKey}`;

// const response=await fetch(url);
// const data=await response.json();

// const results=data.results;


// if(page==1){
//     imageContainer.innerHTML="";
// }

// results.map((result)=>{
//     const imagewrapper=document.createElement('div');
//     imagewrapper.classList.add('search-result');
//     const image=document.createElement('img');
//     image.src= results.url.small;
//     image.alt=results.alt.description;
//     const imageLink=document.createElement('a');
//     imageLink.href=results.links.html;
//     imageLink.target="_blank";
//     imageLink.textContent=results.alt.description;

//     imagewrapper.appendChild(image);
//     imagewrapper.appendChild(imageLink);    
//     imageContainer.appendChild(imagewrapper);
// })

// page++;

// if(page>1){
//     showMoreBtn.style.display="block";
// }
// }



// formEl.addEventListener('submit',(event)=>{
//     event.preventDefault();
//     page=1;
//     searchImages();
// });

// showMoreBtn.addEventListener('click',()=>{
    
//     searchImages();
// });







const apiKey = "qSaVAqxAHbtFD8Iy6z_BOILdW9A_09kcu-5Jr7ZLEnE"; 

const formEl = document.querySelector("form");
const inputEl = document.getElementById('search');
const btnEl = document.getElementById('btn');
const imageContainer = document.querySelector('.Search-Result');
const showMoreBtn = document.getElementById('show-more-button');

let inputData = "";
let page = 1;

async function searchImages() {
    inputData = inputEl.value;
    const url = `https://api.unsplash.com/search/photos?page=${page}&query=${inputData}&client_id=${apiKey}`;

    const response = await fetch(url);
    const data = await response.json();

    const results = data.results;

    if (page == 1) {
        imageContainer.innerHTML = "";
    }

    results.map((result) => {
        const imagewrapper = document.createElement('div');
        imagewrapper.classList.add('search-result');
        const image = document.createElement('img');
        image.src = result.urls.small; // Fixed: using result.urls.small
        image.alt = result.alt_description; // Fixed: using result.alt_description
        const imageLink = document.createElement('a');
        imageLink.href = result.links.html;
        imageLink.target = "_blank";
        imageLink.textContent = result.alt_description; // Fixed: using result.alt_description

        imagewrapper.appendChild(image);
        imagewrapper.appendChild(imageLink);
        imageContainer.appendChild(imagewrapper);
    });

    page++;

    if (page > 1) {
        showMoreBtn.style.display = "block";
    }
}

formEl.addEventListener('submit', (event) => {
    event.preventDefault();
    page = 1;
    searchImages();
});

showMoreBtn.addEventListener('click', () => {
   
    searchImages();
    inputEl.value = ""; 
});