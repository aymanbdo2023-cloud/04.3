import express from 'express';
import chalk from 'chalk';

const app = express();
const port = 4000;
app.use(express.json());

let product = [
  {id: 1, name: "Wireless Mouse", category: "Electronics"},
  {id: 2, name: "Cotton T-Shirt", category: "Clothing"},
  {id: 3, name: "Coffee Mug", category: "Kitchenware"},
  {id: 4, name: "Notebook", category: "Stationery"},
  {id: 5, name: "Desk Lamp", category: "Furniture"},
  {id: 6, name: "Running Shoes", category: "Footwear"},
  {id: 7, name: "Backpack", category: "Accessories"},
  {id: 8, name: "Bluetooth Speaker", category: "Electronics"},
  {id: 9, name: "Yoga Mat", category: "Sports"},
  {id: 10,name: "Water Bottle", category: "Outdoor"}
];

function logger(req, res, next) {
    console.log("Requrest received at ", new Date().toISOString());
    next();
}

app.get('/products', logger, (req, res) => {
    res.send(product);
});

app.get('/products/:id', logger, (req, res) => {
    const prod = product.find(q => q.id === parseInt(req.params.id));
    if (!prod) return res.send("No product with this ID found!!");
    res.send(prod);
});

app.put('/products/:id', logger, (req, res) => {
    const id = parseInt(req.params.id);
    const prod = product.find(p => p.id === id);
    if (!prod) return res.status(404).send("No product found with this ID");

    const { name, category } = req.body;
    if (name) prod.name = name;
    if (category) prod.category = category;

    res.send(prod);
})

app.delete('/products/:id', logger, (req, res) => {
    const id = parseInt(req.params.id);
    const prodIndex = product.findIndex(q => q.id === id);

    if (!prodIndex) return res.status(404).send("No product found with this ID");

    product.splice(prodIndex);
    res.send(`Deleted product with ID: ${id}`);
})

app.post("/products", logger, (req, res) => {
    const { name, category } = req.body;
    if (!name || !category) return res.status(400).send("Please make sure that you gave a name and a category");
    const newProd = {
        id: product.length + 1,
        name: name,
        category: category

    };
    product.push(newProd);
    res.status(201).send(`Added new Product ${newProd.name}`);
});

app.listen(port, () => {
    console.log(chalk.green(`Running server on http://localhost:${port}`));
})

app.get('/status', logger, (req, res) => {
    res.send(process.uptime());
})