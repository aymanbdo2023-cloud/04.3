import express from 'express';
import chalk from 'chalk';
import { body, param, validationResult } from 'express-validator';

const app = express();
const port = 4000;
app.use(express.json());

let quotes = [
    { id: 1, text: "The only limit is your mind" },
    { id: 2, text: "Code is poetry" }
]

app.get('/quotes', (req, res) => {
    res.send(quotes);
}) 

app.post("/quotes", 
    body("text").notEmpty().isString().isLength({ min: 5 }),
    (req, res) => {
        const errors = validationResult(req);        
        if (!errors.isEmpty()) return res.status(400).json( { errors: errors.array() });

        const newQuote = { id: quotes.length + 1, text: req.body.text }
        quotes.push(newQuote);
        res.status(201).json(quotes);
    }
);

app.patch("/quotes/:id",
    body("text").notEmpty().isString().isLength({ min: 5 }),
    param('id').isInt().toInt(),
    (req, res) => {
        const errors = validationResult(req);        
        if (!errors.isEmpty()) return res.status(400).send("Error Occured!");

        const id = req.params.id;
        const text = req.body.text;
        const quoteIndex = quotes.findIndex(q => q.id === id);
        if (quoteIndex === -1) return res.status(404).json({ error: "Quote not found" });

        quotes[quoteIndex].text = text;

        res.send("[*]Updates has been made!\n" + quotes);
    }
)

app.delete("/quotes/:id",
    param("id").isInt().toInt(),
    (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) return res.status(400).send(errorHandling(400));

        const id = req.params.id;

        const quoteIndex = quotes.findIndex(q => q.id === id);
        if (quoteIndex === -1) return res.status(404).send(errorHandling(404));
        quotes.splice(quoteIndex, 1);
        res.sendStatus(204);
});

function errorHandling(code) {
    switch(code) {
        case 404: return "No quotes found!";
        case 400: return "Invalid input!";
        case 201: return "Quote successfully created!";
        case 204: return "Quote successfully deleted!";
    }
}

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(err.status || 500).json({ error: err.message });
});

app.listen(port, () => {
    console.log(`Running server on http://localhost:${port}`);
})