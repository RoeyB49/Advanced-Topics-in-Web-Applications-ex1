# REST API - Posts and Comments

A RESTful API built with Node.js, Express, and MongoDB for managing posts and comments.

## Features

### Post API Endpoints

1. **Add a New Post** - Create a new post in the database
2. **Get All Posts** - Retrieve all posts as a JSON array
3. **Get Post by ID** - Retrieve a specific post by its ID
4. **Get Posts by Sender** - Filter posts by sender ID
5. **Update a Post** - Update an existing post (PUT method)

### Comment API Endpoints (Full CRUD)

1. **Create Comment** - Add a new comment to a post
2. **Read All Comments** - Get all comments
3. **Read Comment by ID** - Get a specific comment
4. **Read Comments by Post** - Get all comments for a specific post
5. **Update Comment** - Update an existing comment
6. **Delete Comment** - Remove a comment

## Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd Advanced-Topics-in-Web-Applications-ex1
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env.dev` file in the root directory:

```
PORT=3000
MONGODB_URI=mongodb://localhost:27017/posts_comments_db
```

4. Make sure MongoDB is running on your system

## Usage

### Start the server in production mode:

```bash
npm start
```

### Start the server in development mode (with nodemon):

```bash
npm run dev
```

The server will start on `http://localhost:3000`

## API Endpoints

### Posts

| Method | Endpoint                   | Description         | Body                         |
| ------ | -------------------------- | ------------------- | ---------------------------- |
| GET    | `/post`                    | Get all posts       | -                            |
| GET    | `/post?sender=<sender_id>` | Get posts by sender | -                            |
| GET    | `/post/:id`                | Get post by ID      | -                            |
| POST   | `/post`                    | Create new post     | `{ title, content, sender }` |
| PUT    | `/post/:id`                | Update post         | `{ title, content, sender }` |
| DELETE | `/post/:id`                | Delete post         | -                            |

### Comments

| Method | Endpoint                    | Description          | Body                          |
| ------ | --------------------------- | -------------------- | ----------------------------- |
| GET    | `/comment`                  | Get all comments     | -                             |
| GET    | `/comment?postId=<post_id>` | Get comments by post | -                             |
| GET    | `/comment/:id`              | Get comment by ID    | -                             |
| POST   | `/comment`                  | Create new comment   | `{ content, postId, sender }` |
| PUT    | `/comment/:id`              | Update comment       | `{ content, postId, sender }` |
| DELETE | `/comment/:id`              | Delete comment       | -                             |

## Testing

Use the `request.rest` file with the REST Client extension in VS Code to test all endpoints. The file contains:

- Individual endpoint tests
- Sample workflow demonstrating the full API usage
- Examples with proper request bodies

## Project Structure

```
.
├── src/
│   ├── controllers/
│   │   ├── baseController.js      # Base CRUD controller
│   │   ├── postController.js      # Post-specific controller
│   │   └── commentController.js   # Comment-specific controller
│   ├── models/
│   │   ├── postModel.js          # Post schema and model
│   │   └── commentModel.js       # Comment schema and model
│   ├── routes/
│   │   ├── postRoutes.js         # Post API routes
│   │   └── commentRoutes.js      # Comment API routes
│   ├── index.js                  # App initialization and configuration
│   └── server.js                 # Server entry point
├── request.rest                  # API testing file
├── package.json
├── .gitignore
└── README.md
```

## Technologies Used

- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling

## Git Commits

The project is organized into logical commits for each development step:

1. Initial setup (package.json, .gitignore)
2. Express server and MongoDB connection
3. Base controller and Post model/controller
4. Post API routes
5. Comment model and controller
6. Comment API routes
7. API documentation (request.rest)

## Authors

Assignment 1 - Advanced Topics in Web Applications

In this assignment, we will create a REST API using Node.js and Express.
