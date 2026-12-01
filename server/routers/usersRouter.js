import db from '../database/connections.js';
import { Router } from 'express';

const router = Router();

import { signUp, logIn } from '../util/passwordUtil';


// prepare gives us:
// 1. get (returns an object, the row)
// 2. all (returns an array, all rows that match)
// 3. iterate (returns an iterator that we can call .next() on)

router.post('/sign-up', async (req, res) => {
    if(req.session.user) {
        return res.status(400).send({ errorMessage: "Already logged in" });
    }
    const { email, password } = req.body || {};
    console.log(req.body.email);

    if (!email || !password) {
        return res.status(400).send({ errorMessage: "The key `email` and `password` must be defined in the body" });
    }

    if(db.prepare(`SELECT email FROM users WHERE email = '${email}';`).get()) {
        return res.status(400).send({ errorMessage: "A user with this email already exists" });
    }

    try {
        const hashedPassword = await signUp(password);
        console.log(hashedPassword);
        const result = db.prepare(`INSERT INTO users (email, user_password) VALUES (?, ?)`).run(email, hashedPassword);

        console.log(result);
        req.session.user = email;
        res.send({ data: [result, `Logged into ${email}`] });
    } catch (error) {
        console.log(error);

        res.status(500).send({ errorMessage: "Error in creating a new user" });
    }
});

router.post('/log-in', async (req, res) => {
    if(req.session.user) {
        return res.status(400).send({ errorMessage: "Already logged in" });
    }
    const { email, password } = req.body || {};

    if (!email || !password) {
        return res.status(400).send({ errorMessage: "The key `email` and `password` must be defined in the body" });
    }

    if(!db.prepare(`SELECT email FROM users WHERE email = '${email}';`).get()) {
        return res.status(400).send({ errorMessage: "No user found with this email" });
    }

    try {
        const hashedPassword = await logIn(password, db.prepare(`SELECT user_password FROM users WHERE email = '${email}';`).get().user_password);
        if(hashedPassword){
            console.log(":)");
            req.session.user = email;
            res.send({ data: `logged into ${email}` });
        } else {
            return res.status(400).send({ errorMessage: "Wrong password" });
        }

    } catch (error) {
        console.log(error);

        res.status(500).send({ errorMessage: "Error logging in" });
    }

});

router.post('/log-out', (req, res) => {
    req.session.destroy(() => {
        res.send({ data: "Logged out"});
    })
});


export default router;