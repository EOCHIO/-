const PRODUCTS_URL = "https://gigihhjjh-1dd1.restdb.io/rest/products";
const API_KEY = "6b030be5cb1c247bb3625fc7";

const newProductForm = document.getElementById("newProductForm");
newProductForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const { name, desc, img, price} = e.target;

    const newProduct = {
        name: name.value,
        desc: desc.value,
        img: img.value,
        price: price.value,
    };

    createNewProduct(newProduct);
});

async function createNewProduct(body) {
  try {
    const option = {
      method: "POST",
      headers: {
        "cache-control": "no-cache",
        "x-apikey": API_KEY,
        "content-type": "applicaton/json",
      },
      body: JSON.stringify(body),
    };
    const res = await fetch(PRODUCTS_URL, options);
    if (!res.ok) {
      throw new Error("Error" + res.status);
    }
    const data = await res.json();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}
