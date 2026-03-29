<!-- mongoDB -->


# TYPE OF DATA STORAGE  - SQL | NO_SQL
 [SQL] : structured way of storing data. 
 [No-SQL] : Storing Data in un-organized form using ***ODM*** - [mongoDB]
mongoDB is an `ODM` mapping based data storing model [Object-Document-Mapping] 
-------------------------------------------------------------------------------------------------------

# *data Storage*: 


# TYPE OF ***SERVERS*** : there are two type of servers in an web app [APPLICATION-SERVER] | [DBS-SERVER].

*it also provide VALIDATION and AUTHENTICATION*

# Terminologies: -[DATABASE] - [Collection] - [Document] - [Schemas] - [Keys] - [Modules].
Database → Contains multiple collections.

[DATABASE] → Contains multiple collections.

[COLLECTIONS] → Stores multiple documents. //SET DATA like- products-collection, ex-prod.-collec.,users-collec.

[DOCUMENT] → A JSON-like object that holds data.

[SCHEMAS] → used in frameworks like Mongoose to define structure.

[KEYS] → Represent the field names inside documents.

[MODULES] → Not a standard MongoDB term, but could refer to additional functionalities or Node.js modules interacting with MongoDB.


--------------------------------------------------------------------------------------------------------
[DOCUMENT] =>          CODE            |           DATABASE
                *connect-mongoDB*      |    database create
                 *model cerate*        |    Collection create 
                 *Create code*         |    document create 
--------------------------------------------------------------------------------------------------------

# mongoDB installation
# mongoDB connection
# Schema


# CRUD operations [Create-Update-Delete]
<!-- performing CRUD operations` -->    

// [CREATE].db.create({});
// Ek naya user create karne ke liye required fields bharni padti hain
db.create({
  name: "Dummy Name",             // User ka full name
  email: "dummy@example.com",     // Unique email address
  password: "securePassword123",  // Hashed ya plain password
  age: 25,                        // (optional) Age of the user
  role: "user"                    // (optional) Role - user/admin/etc
});

// [READ]db.find({});
// Users ko read karne ke liye filter pass karo
db.find({
  email: "dummy@example.com"      // Jis email wale user ko dhoondhna hai
  // ya koi aur filter: { age: { $gt: 18 } }
});

// [UPDATE] db.update({});
// Kisi specific user ka data update karna hai
db.update(
  { email: "dummy@example.com" },       // Filter - kisko update karna hai
  { $set: { name: "Updated Name" } }    // Update - kya update karna hai
);

// [DELETE] db.delete({});
// Kisi user ko delete karna hai
db.delete({
  email: "dummy@example.com"      // Kis email wale user ko delete karna hai
});

<!-- Agar tum CRUD operations mein limit lagana chahte ho (jaise ki sirf 10 records read karna ya update/delete sirf pehle match pe lagana), toh uske liye generally tum find, update, aur delete methods mein options ya chaining ka use karte ho, *depending on the library you're using*. -->
[UPDATE] with Limit
Agar tum Mongoose use kar rahe ho:

js
Copy code
<!-- // Update only one matching document
userModule.updateOne(
  { role: "user" },
  { $set: { role: "premium-user" } }
); -->

<!-- // Agar multiple documents update karne ho toh:
userModule.updateMany(
  { role: "user" },
  { $set: { role: "premium-user" } }
); -->

 Agar tum normal .find() ke bajay data process kar rahe ho (grouping, sorting, joining etc.), tab [$match] ka use hota hai inside aggregate().