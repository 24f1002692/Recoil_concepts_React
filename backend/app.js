const express = require('express')
const app = express()
const cors = require('cors')

// In-memory todos
let todos = [
  { id: 1, title: "Buy groceries", description: "Milk, Eggs, Bread" },
  { id: 2, title: "Finish project", description: "Complete Express API task" },
  { id: 3, title: "Workout", description: "30 mins running" }
];

// Middleware so Express can parse JSON (optional but useful)
app.use(express.json());
app.use(cors({
  origin: "http://localhost:5173"
}));


function generateNotifications() {
  return {
    network: Math.floor(Math.random() * 30),       // 0–199
    jobs: Math.floor(Math.random() * 25),           // 0–19
    messages: Math.floor(Math.random() * 50),       // 0–49
    notifications: Math.floor(Math.random() * 25)  // 0–99
  };
}

app.get('/notifications', (req, res) => {
    const notifications = generateNotifications();
    return res.json({
        notifications: notifications
    })
})

app.get('/allTodos', (req, res) => {
    return res.json({
        todos: todos
    });
});

app.get('/allTodos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const todo = todos.find(todo => todo.id == id)

    if (!todo){
        return res.json({
            msg : 'No todo exist with this id'
        })
    }

    return res.json({
        todo: todo
    })
});


app.listen('3000', () => {
    console.log('server started')
})