# 📝 Todo List API

A complete RESTful API for task management (To-Do List) developed with Node.js, Express, and MongoDB, containerized with Docker.

## 🚀 Technologies

- **Node.js** - JavaScript runtime environment (Hosted in a Docker container)
- **Express** - Minimalist web framework
- **MongoDB** - NoSQL database (hosted in a Docker container)
- **Mongoose** - ODM (Object Data Modeling) for MongoDB
- **Docker** - Application containerization
- **Docker Compose** - Container orchestration
- **Mongo Express** - Web interface for managing MongoDB
- **Nodemon** - Automatic server restart

## 📋 Prerequisites

- [Node.js](https://nodejs.org/) (v20 or higher)
- [Docker](https://www.docker.com/) and Docker Compose
- [Git](https://git-scm.com/)

## 🔧 Installation

### 1. Clone the repository

```bash
git clone https://github.com/Cauanz/todo-list.git
cd todo-list
```

### 2. Configure the environment variables

Create the configuration files in the `backend/` folder:

**mongo.env**

```env
MONGO_INITDB_ROOT_USERNAME=admin
MONGO_INITDB_ROOT_PASSWORD=password
```

**mongo-express.env**

```env
ME_CONFIG_MONGODB_ADMINUSERNAME=admin
ME_CONFIG_MONGODB_ADMINPASSWORD=password
ME_CONFIG_MONGODB_URL=mongodb://admin:password@mymongo:27017/
ME_CONFIG_BASICAUTH=false
```

**`.env`** (in the `backend/` folder)

```env
MONGODB_URL=mongodb://admin:admin@mymongo:27017/
```

### 3. Start the Docker containers

```bash
cd backend
docker-compose up -d
```

This will start:

- The Node.js application on port **3000**
- MongoDB on port **27017**
- Mongo Express on port **8081**

## 📦 Local Installation (without Docker)

If you prefer to run locally without Docker:

```bash
cd backend
npm install
npm run dev
```

> **Note:** You will need a running instance of MongoDB locally or configure the `MONGODB_URL` to point to a remote cluster.

## 📖 Usage

### API Endpoints

| Method   | Endpoint     | Description                     |
| -------- | ------------ | ----------------------------- |
| `GET`    | `/todos`     | Returns all tasks              |
| `POST`   | `/todos`     | Creates a new task             |
| `GET`    | `/todos/:id` | Returns a specific task        |
| `PUT`    | `/todos/:id` | Updates an existing task       |
| `DELETE` | `/todos/:id` | Deletes a task                 |

### Request Examples

#### Create a new task

```bash
POST http://localhost:3000/todos
Content-Type: application/json

{
  "title": "My first task",
  "content": "Detailed description of the task"
}
```

#### List all tasks

```bash
GET http://localhost:3000/todos
```

#### Get a specific task  

```bash
GET http://localhost:3000/todos/:id
```

#### Update a task

```bash
PUT http://localhost:3000/todos/:id
Content-Type: application/json

{
  "title": "Updated task",
  "content": "New description"
}
```

#### Delete a task

```bash
DELETE http://localhost:3000/todos/:id
```

### Data Model

```javascript
{
  "_id": "ObjectId",
  "title": "String",
  "content": "String",
  "created_at": "Date",
  "modified_at": "Date"
}
```

## 🗂️ Project Structure

```
todo-list/
├── backend/
│   ├── controllers/
│   │   └── todo.js          # Route logic
│   ├── models/
│   │   └── todo-model.js    # MongoDB schema
│   ├── routes/
│   │   └── router.js        # Route definitions
│   ├── mongo-data/          # MongoDB persisted data
│   ├── app.js               # Main application file
│   ├── package.json         # Project dependencies
│   ├── Dockerfile           # API container configuration
│   ├── docker-compose.yaml  # Container orchestration
│   ├── mongo.env            # MongoDB environment variables
│   └── mongo-express.env    # Mongo Express environment variables
└── readme.md
```

## 🐳 Docker

### Useful Commands

```bash
# Start the containers
docker-compose up -d

# View logs
docker-compose logs -f

# Stop the containers
docker-compose down

# Rebuild the images
docker-compose build

# Start with rebuild
docker-compose up --build
```

### Access interfaces

- **API:** http://localhost:3000
- **Mongo Express:** http://localhost:8081

## 🛠️ Development

The project is configured with **hot reload** thanks to Nodemon and Docker Compose watch mode. Any changes to the files will be reflected automatically.

## 📝 Environment Variables

| Variable                     | Description                    |
| ---------------------------- | ---------------------------- |
| `MONGODB_URL`                | MongoDB connection URL |
| `MONGO_INITDB_ROOT_USERNAME` | MongoDB admin user     |
| `MONGO_INITDB_ROOT_PASSWORD` | Admin password               |

## 🤝 Contributing

Contributions are always welcome! Feel free to open issues or pull requests.

## 📄 License

This project is licensed under the ISC license.

---

Developed with ❤️ for a portfolio project.
