import db from '../database/connections.js';
import { Router } from 'express';

const router = Router();


// prepare gives us:
// 1. get (returns an object, the row)
// 2. all (returns an array, all rows that match)
// 3. iterate (returns an iterator that we can call .next() on)



router.get('/api/users', async (req, res) => {
    const result = db.prepare('SELECT * FROM users;').all();

    res.send({ data: result });
});

router.post('/api/users', async (req, res) => {
    const { email, password } = req.body || {};
    console.log(req.body.email);

    if (!email || !password) {
        return res.status(400).send({ errorMessage: "The key `email` and `password` must be defined in the body" });
    }

    if(db.prepare(`SELECT email FROM users WHERE email = '${email}';`).get()) {
        return res.status(400).send({ errorMessage: "A user with this email already exists" });
    }

    try {
        const result = db.prepare(`INSERT INTO users (email, user_password) VALUES (?, ?)`).run(email, password);

        console.log(result);

        res.send({ data: result });
    } catch (error) {
        console.log(error);

        res.status(500).send({ errorMessage: "Error in creating a new user" });
    }
});



export default router;