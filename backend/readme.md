# Set up Backend

- npm i init : To initialize backend
- npm i express : To install express package

## i didn't install bod-parser yet
- npm i body-parser : body-parser is a middleware in Node.js (used with Express) that helps you read data sent in the request body (like form data or JSON).
  But In new versions of Express, you do NOT need body-parser separately because Express already includes it.
{
    const express = require("express");
    const app = express();

    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));
}


- npm i cors : Cross-Origin Resource Sharing.
It is a middleware in Express.js that allows your frontend (React) to communicate with your backend (Node/Express) when they run on different domains/ports.

- npm i dotenv : dotenv is a Node.js package that allows you to store sensitive information (like database passwords, API keys, JWT secrets, etc.) in a separate file called .env, so you don’t write them directly in your code.

- npm i mongoose : mongoose helps you interact with MongoDB in a structured, easy, and safe way.

- npm i passport : is an authentication middleware for Node.js / Express. It helps you log users in securely.

- npm i passport-local : is a Passport.js strategy used to authenticate users using email/username + password (normal login form).
It does not handle hashing or saving passwords by itself — you handle that (usually with bcrypt + mongoose).
passport-local only checks if the user exists and the password is correct.

- npm i passport-local-mongoose is a plugin for Mongoose that automatically handles:\
a. Hashing passwords\
b. Salting passwords\
c. Storing passwords securely\
d. Login authentication logic\
e. Adds .register() and .authenticate() methods to your model\
So instead of writing password hashing and comparing manually 
passport-local-mongoose does it for you.


# Data 
- Positions and Holdings Temp data saved in MongoDB

# Authentication & Autheroziation

- express-session