import express from "express";

const app = express();
const PORT = 5000;


app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});


app.use(express.json());

let dishes = [
    {
        id: 1,
        name: "Veggie Burger",
        cuisine: "Western",
        category: "Snacks",
        price: 90,
        quantityAvailable: 20
    },
    {
        id: 2,
        name: "Paneer Wrap",
        cuisine: "Indian",
        category: "Snacks",
        price: 120,
        quantityAvailable: 0
    },
    {
        id: 3,
        name: "Masala Paneer Dosa",
        cuisine: "South Indian",
        category: "Breakfast",
        price: 80,
        quantityAvailable: 15
    }
];


app.get("/", (req, res) => {
    res.status(200).send("<h1>Welcome to College Canteen</h1>");
});

app.get("/timings", (req, res) => {
    res.status(200).send(`
        <h1>College Canteen</h1>
        <p>Serving Hours: 8:00 AM - 5:00 PM</p>
    `);
});



app.get("/dishes", (req, res) => {
    const { category } = req.query;

    if (category) {
        const filteredDishes = dishes.filter(
            dish => dish.category.toLowerCase() === String(category).toLowerCase()
        );
        return res.status(200).json(filteredDishes);
    }

    res.status(200).json(dishes);
});

app.get("/dishes/:id", (req, res) => {
    const id = Number(req.params.id);
    const dish = dishes.find(item => item.id === id);

    if (!dish) {
        return res.status(404).json({ message: "Dish not found" });
    }

    res.status(200).json(dish);
});

app.post("/dishes", (req, res) => {
    const { id, name, cuisine, category, price, quantityAvailable } = req.body ?? {};

    const requiredFields = [id, name, cuisine, category, price, quantityAvailable];
    if (requiredFields.some(value => value === undefined || value === null || value === "")) {
        return res.status(400).json({ message: "All dish fields are required" });
    }

    if (typeof price !== "number" || !Number.isFinite(price) || price <= 0) {
        return res.status(400).json({ message: "Price must be a positive number" });
    }

    if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
        return res.status(400).json({ message: "ID must be a positive integer" });
    }

    if (dishes.some(dish => dish.id === Number(id))) {
        return res.status(409).json({ message: "Dish ID already exists" });
    }

    const newDish = {
        id: Number(id),
        name: String(name),
        cuisine: String(cuisine),
        category: String(category),
        price,
        quantityAvailable: Number(quantityAvailable)
    };

    dishes.push(newDish);
    res.status(201).json({
        message: "Dish added successfully",
        dish: newDish
    });
});

app.put("/dishes/:id", (req, res) => {
    const id = Number(req.params.id);
    const dish = dishes.find(item => item.id === id);

    if (!dish) {
        return res.status(404).json({ message: "Dish not found" });
    }

    const { name, cuisine, category, price, quantityAvailable } = req.body ?? {};

    if (price !== undefined &&
        (typeof price !== "number" || !Number.isFinite(price) || price <= 0)) {
        return res.status(400).json({ message: "Price must be a positive number" });
    }


    if (name !== undefined) dish.name = String(name);
    if (cuisine !== undefined) dish.cuisine = String(cuisine);
    if (category !== undefined) dish.category = String(category);
    if (price !== undefined) dish.price = price;
    if (quantityAvailable !== undefined) dish.quantityAvailable = Number(quantityAvailable);

    res.status(200).json({
        message: "Dish updated successfully",
        dish
    });
});

app.delete("/dishes/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = dishes.findIndex(item => item.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Dish not found" });
    }

    const deletedDish = dishes.splice(index, 1)[0];
    res.status(200).json({
        message: "Dish deleted successfully",
        dish: deletedDish
    });
});

app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
});

app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        return res.status(400).json({ message: "Invalid JSON in request body" });
    }

    console.error(err);
    res.status(500).json({ message: "Internal server error" });
});

app.listen(PORT, () => {
    console.log(`Express Server running at http://localhost:${PORT}`);
});
