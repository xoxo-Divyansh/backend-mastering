//userModel
 full name: String 
 email: String
password: String
cart: Array
isadmin: boolean
orders: array
contact: Number
picture: db

//ProductModel

image: db
name: String 
price: Number
discount: Number
bgcolor: String
pandecolor: String
textcolor: String
description: String

//Saperation of concerns
// This file contains the schema definitions for user and product models.
// It is important to keep the schema definitions organized and separate from other logic.
// This helps in maintaining the codebase and makes it easier to manage changes in the future.



<!--  for congig fiels use "kabab-case" and use "camelCase" for Routes -->
?//export DEBUG=development:* =>  $env:DEBUG = "development:*"

