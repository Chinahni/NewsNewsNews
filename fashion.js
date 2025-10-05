
//fashion.js

const brandArray = ["Abra", "Acne Studios", "Adidas", "Ader Error", "Aesop", "Agnès b.", "Aime Leon Dore","Alaia", "Alexander McQueen","Alexander wang", "Amiri", "Ann Demeulemeester", "Armani", "Asics", "Balenciaga", "Balmain","Bekh","Blumarine","Bode","Boss","Bottega Veneta","Brioni","Burberry","C.P. Company","Calvin Klein","Canada Goose","Carhartt WIP","Cartier","Chanel","Chloé","Christian Dior","Christian Louboutin","Clarks","Coach New York","Comme des Garçons","Converse","Courrèges","Crocs","Damir Doma","Daniel Wellington","David Yurman","Delvaux","Dior Homme","Dolce & Gabbana","Dr. Martens","Dsquared2","Dunhill","Ecco","Ed Hardy","Elie Saab","Emporio Armani","Ermenegildo Zegna","Fendi","Fila", "Fjällräven", "Fred Perry", "Ganni", "Giorgio Armani", "Givenchy", "Golden Goose", "Gucci", "H&M", "Hermès", "Hugo Boss", "Iceberg", "Isabel Marant", "Jacquemus", "Jil Sander", "Jimmy Choo", "John Lobb", "Kenzo", "Lacoste", "Lanvin", "Levi's", "Loewe", "Louis Vuitton", "Maje", "Manolo Blahnik", "Marc Jacobs", "Marni", "Max Mara", "Michael Kors", "Missoni", "Moncler", "Moschino", "Mulberry", "New Balance", "Nike", "Off-White", "Palm Angels", "Patagonia", "Paul Smith", "Prada", "Proenza Schouler", "Puma",  "Raf Simons",  "Reebok",  "Rick Owens",  "Roberto Cavalli",  "Saint Laurent",  "Salvatore Ferragamo",  "Sandro Paris",  "Skechers" ,  "Stella McCartney" ,  "Stone Island" ,  "Supreme" ,  "Ted Baker" ,  "The North Face" ,  "Thom Browne" ,  "Tom Ford" ,  "Tommy Hilfiger" ,  "Tory Burch" ,  "Under Armour" ,  "Valentino" ,  "Versace" ,  "Vans" ,  "Vetements" ,  ];

const brandName = [...brandArray].sort()
const getFashionButton = document.getElementById('getFashionButton');
const fashionInput = document.getElementById('fashionInput');
const brandButton = document.getElementById("brandButton")
const brandList = document.getElementById("brandList");
const fashionDiv = document.getElementById('fashionDiv');

brandButton.addEventListener('click', () => {
    brandList.innerHTML = "";
    brandName.forEach(brand => {
        const li = document.createElement("li");
        li.textContent = brand;
        li.style.cursor = "pointer";
        li.addEventListener("click", () => {
            fashionInput.value = brand;
        })
        brandList.appendChild(li); 
    })  
})

document.addEventListener("click", (event) => {
  if (!brandButton.contains(event.target) && !brandList.contains(event.target)) {
    brandList.innerHTML = "";
  }
});

getFashionButton.addEventListener('click',async () => {
    const brandValue = fashionInput.value   
    console.log("Button clicked! Brand value:", brandValue);
    // const apiKey = "1a031a30-9739-11f0-907a-295d2b21eb1d";
    

    try {

        const url = `http://localhost:5000/fashion?q=${encodeURIComponent(brandValue)}`;
        const response = await fetch(url);
        const data = await response.json();
    
    

        if (data.news_results && data.news_results.length > 0) {
            // const article = data.articles[0];
            fashionDiv.innerHTML =`
            <h2>Your top Fashion News are</h2>
            `
            data.news_results.slice(0, 6).forEach(article => {
              fashionDiv.innerHTML += `
              <h3>${article.title}</h3>
              ${article.thumbnail ? `<img src="${article.thumbnail}" alt="Article Image" style="max-width: 300px;">` : ""}
              <p>${article.description || ""}</p>
              <a href="${article.url}" target="_blank">Read more</a>
              `;
          });
        
        } else{
            fashionDiv.innerHTML = `<p>Brand not found. Please try again.</p>`;
        }
    }
    catch (error) {
        fashionDiv.innerHTML = `<p>Error fetching brand data. Please try again later.</p>`;
    }
})