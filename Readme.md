# Backend Mastering

A structured backend learning repository built while practicing JavaScript, Node.js, Express.js, MongoDB, authentication, templating, file handling, and project organization.

This repository is not a single application. It is a learning workspace that collects multiple backend projects, practice modules, notes, and experiments in one place. The goal is to make the journey from backend basics to more production-oriented structure easy to follow, revisit, and track.

## Repository Purpose

This repo is designed to help you:

- learn backend development by building projects instead of only reading theory
- move step by step from Express fundamentals to database-backed applications
- practice authentication, CRUD, relationships, sessions, uploads, and real project structure
- keep notes, experiments, and mini projects together in one organized learning archive
- track progress across topics and revisit concepts when needed

## Core Stack

- JavaScript
- Node.js
- Express.js
- MongoDB
- Mongoose
- EJS
- JWT
- bcrypt
- Multer
- Socket.IO

## Learning Philosophy

The repository grows in layers:

1. Start with backend basics and simple Express practice.
2. Add form handling, cookies, sessions, and server-side rendering.
3. Connect MongoDB and design data models.
4. Build CRUD flows and data associations.
5. Add authentication with JWT and password hashing.
6. Handle uploads and more realistic project structure.
7. Move toward larger, more organized backend applications.

## Repository Structure

### Root-level files

- `src/`
  A starter scaffold for a more production-style backend setup. The current files are placeholders, but the structure shows the intended direction for cleaner application organization.
- `public/`
  Shared public assets folder scaffold.
- `package.json`
  Root package metadata with a `dev` script pointing to `src/index.js`.

### Learning modules and projects

| Folder | Focus Area | What You Learn |
| --- | --- | --- |
| `backend-learning` | Backend basics | Introductory Express practice, Node.js fundamentals, notes, and early experiments |
| `formHandling,cookies and sessions` | Request handling | Forms, cookies, sessions, EJS views, and browser-server data flow |
| `CRUD opertions with Ejs` | CRUD basics | Server-side CRUD flow with Express and EJS |
| `mongoDB` | Database connection | Connecting Express to MongoDB using Mongoose and working with models |
| `mongoDBDataAssociation` | Data relationships | Referencing and associating data across collections |
| `practiceCrud` | CRUD with database | End-to-end CRUD with views, Mongoose models, and practical routing |
| `NotesMakerProject` | Small product build | Notes app practice with EJS, file handling, and multi-page interaction |
| `multer-formHandling` | File uploads | Upload handling, forms, multipart requests, and MongoDB integration |
| `1AuthOuthwithJWTTokenBcrypt` | Authentication fundamentals | Password hashing, JWT basics, cookies, and secure auth flow |
| `2AuthOuthwithMongoDB` | Auth with database | Authentication integrated with MongoDB models and EJS views |
| `mini-project-1` | Full-stack backend practice | Users, posts, auth, uploads, EJS, and Mongo-backed application flow |
| `ChessGame` | Real-time backend concepts | Express, EJS, Socket.IO, and event-driven real-time interaction |
| `project-1` | Advanced organized backend project | Structured folders, routes, models, config, JWT, bcrypt, uploads, and scalable project layout |
| `fillingFormPractice[pending...]` | Work in progress | Reserved for future form practice or incomplete experiments |

## Detailed Module Guide

### 1. `backend-learning`
The starting point of the journey. This folder contains early backend practice, notes, and small Express exercises.

**Main learning outcomes**
- understand how Node.js runs backend JavaScript
- learn basic Express server setup
- practice routes and response handling
- build comfort with backend terminology and workflow

### 2. `formHandling,cookies and sessions`
A focused practice area for handling browser input and server-managed state.

**Main learning outcomes**
- submit and process form data
- understand cookies and how they persist information
- understand sessions and stateful user experience
- render views with EJS

### 3. `CRUD opertions with Ejs`
An early CRUD exercise using server-rendered templates.

**Main learning outcomes**
- structure create, read, update, and delete flows
- connect routes to rendered UI
- understand how backend logic supports page-driven apps

### 4. `mongoDB`
Introduces MongoDB and Mongoose into the learning flow.

**Main learning outcomes**
- connect a Node/Express app to MongoDB
- define simple models with Mongoose
- perform basic database operations
- understand why ODMs help organize backend data access

### 5. `mongoDBDataAssociation`
Moves from standalone documents to connected data.

**Main learning outcomes**
- model one-to-many or related records
- understand references between collections
- work with more realistic data relationships

### 6. `practiceCrud`
A practical CRUD project with views and models.

**Main learning outcomes**
- combine Express, EJS, and Mongoose in one flow
- structure user-facing CRUD operations
- practice reading and updating records from views

### 7. `NotesMakerProject`
A small product-style project that turns concepts into something user-facing.

**Main learning outcomes**
- build pages that create and manage notes
- organize routes and views around a real use case
- practice turning backend learning into a simple app experience

### 8. `multer-formHandling`
Introduces file uploads and multipart form handling.

**Main learning outcomes**
- handle uploaded files with Multer
- understand multipart requests
- combine form data and file data in backend processing

### 9. `1AuthOuthwithJWTTokenBcrypt`
The first authentication-focused module.

**Main learning outcomes**
- hash passwords with bcrypt
- generate and verify JWTs
- understand the difference between plain credentials and secure auth storage
- start thinking about backend security

### 10. `2AuthOuthwithMongoDB`
Authentication is now connected to a real database-backed application.

**Main learning outcomes**
- store users in MongoDB
- combine auth logic with Mongoose models
- render protected or user-specific views
- understand how auth fits into full application flow

### 11. `mini-project-1`
A more complete backend practice project using multiple concepts together.

**Main learning outcomes**
- combine auth, models, EJS, uploads, and app flow
- work with users and posts
- build a more realistic multi-feature backend project
- practice feature integration instead of isolated exercises

### 12. `ChessGame`
A project that expands beyond CRUD into real-time communication.

**Main learning outcomes**
- understand event-driven communication with Socket.IO
- work with real-time updates between users
- connect Express rendering with WebSocket-style interaction
- see how backend systems can support interactive apps

### 13. `project-1`
The most organized and advanced backend module in this repository.

**Highlights**
- route-based structure
- models folder
- config-based setup
- JWT authentication
- bcrypt password handling
- file upload support with Multer
- clearer separation of responsibilities

**Main learning outcomes**
- move from practice scripts to more maintainable backend architecture
- separate concerns across routes, models, config, and utilities
- think in terms of scalable project organization
- prepare for more production-ready backend work

## Recommended Learning Order

If you are using this repo as a study path, this is the recommended sequence:

1. `backend-learning`
2. `formHandling,cookies and sessions`
3. `CRUD opertions with Ejs`
4. `mongoDB`
5. `mongoDBDataAssociation`
6. `practiceCrud`
7. `NotesMakerProject`
8. `multer-formHandling`
9. `1AuthOuthwithJWTTokenBcrypt`
10. `2AuthOuthwithMongoDB`
11. `mini-project-1`
12. `ChessGame`
13. `project-1`

This order starts with fundamentals, introduces persistence, then builds toward authentication, uploads, real-time communication, and cleaner architecture.

## Progress Tracker

Use this checklist to track progress through the repository:

- [ ] Backend basics with Node.js and Express
- [ ] Routing and request/response handling
- [ ] Forms, cookies, and sessions
- [ ] Server-side rendering with EJS
- [ ] MongoDB connection with Mongoose
- [ ] Model creation and schema design
- [ ] CRUD operations with database-backed views
- [ ] Data association and references
- [ ] Authentication with JWT
- [ ] Password hashing with bcrypt
- [ ] File uploads with Multer
- [ ] Real-time communication with Socket.IO
- [ ] Larger project folder organization
- [ ] Production-oriented backend structure thinking

## What You Learn From This Repository

By studying and building through this repository, you can develop practical understanding of:

- how backend servers are structured in Node.js
- how Express simplifies routing and middleware
- how EJS helps render dynamic pages from backend data
- how MongoDB and Mongoose support persistent application data
- how authentication works in real applications
- how uploads, cookies, sessions, and tokens fit into backend systems
- how to gradually organize code into a cleaner and more scalable structure

## How To Use This Repository

### Explore one module at a time
Each project folder is its own learning unit. Open a folder, inspect the files, install dependencies if needed, and run that module independently.

### General workflow

```bash
cd <project-folder>
npm install
npm start
```

Some folders may use different entry files or scripts, so check the local `package.json` inside that folder before running.

### Study method

A strong approach for this repository is:

1. read the folder structure
2. inspect the entry file such as `app.js` or `index.js`
3. review models, routes, and views
4. read notes files where available
5. run the project and test the flow manually
6. make a small improvement or rebuild the same concept yourself

## Notes and Learning Material

Several folders contain notes files such as:

- `notes.md`
- `Notes.md`
- `practice.md`
- `cheetSheet.md`

These files are useful for understanding the reasoning behind the code and for revising concepts after practice.

## Current Direction

The repository already demonstrates strong hands-on learning across backend fundamentals and intermediate project building. The next natural steps for growth would be:

- validation and error handling standardization
- environment variable cleanup across projects
- reusable middleware patterns
- API-first project variants
- testing with Jest or similar tools
- deployment-ready configuration

## Visual Reference

System design / model link:

- [Backend model reference](https://app.eraser.io/workspace/YtPqZ1VogxGy1jzIDkzj)

## Author

**Divyansh Raj Tripathi**

This repository reflects a practical backend learning journey built through repeated implementation, experimentation, and project-based practice.
