const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3001;
const DB_FILE = path.join(__dirname, 'database.json');

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// ==================== DATABASE ====================
function readDB() {
    try {
        if (fs.existsSync(DB_FILE)) {
            const data = fs.readFileSync(DB_FILE, 'utf8');
            return JSON.parse(data);
        }
    } catch (err) {
        console.error('Error reading database:', err);
    }
    return { todos: [], notes: [], events: [] };
}

function writeDB(data) {
    try {
        fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf8');
        return true;
    } catch (err) {
        console.error('Error writing database:', err);
        return false;
    }
}

// ==================== ROUTES ====================

// Get all data
app.get('/api/data', (req, res) => {
    const data = readDB();
    res.json(data);
});

// ========== TODOS ==========
app.get('/api/todos', (req, res) => {
    const data = readDB();
    res.json(data.todos || []);
});

app.post('/api/todos', (req, res) => {
    const data = readDB();
    const todo = {
        id: Date.now().toString(36) + Math.random().toString(36).substr(2, 6),
        title: req.body.title,
        priority: req.body.priority || 'low',
        dueDate: req.body.dueDate || '',
        category: req.body.category || '',
        completed: false,
        createdAt: new Date().toISOString()
    };
    data.todos = data.todos || [];
    data.todos.push(todo);
    writeDB(data);
    res.json(todo);
});

app.put('/api/todos/:id', (req, res) => {
    const data = readDB();
    const index = data.todos.findIndex(t => t.id === req.params.id);
    if (index === -1) return res.status(404).json({ error: 'Not found' });
    
    data.todos[index] = { ...data.todos[index], ...req.body, id: req.params.id };
    writeDB(data);
    res.json(data.todos[index]);
});

app.delete('/api/todos/:id', (req, res) => {
    const data = readDB();
    data.todos = data.todos.filter(t => t.id !== req.params.id);
    writeDB(data);
    res.json({ success: true });
});

// ========== NOTES ==========
app.get('/api/notes', (req, res) => {
    const data = readDB();
    res.json(data.notes || []);
});

app.post('/api/notes', (req, res) => {
    const data = readDB();
    const note = {
        id: Date.now().toString(36) + Math.random().toString(36).substr(2, 6),
        title: req.body.title || 'Untitled',
        content: req.body.content || '',
        category: req.body.category || '',
        createdAt: new Date().toISOString()
    };
    data.notes = data.notes || [];
    data.notes.push(note);
    writeDB(data);
    res.json(note);
});

app.put('/api/notes/:id', (req, res) => {
    const data = readDB();
    const index = data.notes.findIndex(n => n.id === req.params.id);
    if (index === -1) return res.status(404).json({ error: 'Not found' });
    
    data.notes[index] = { ...data.notes[index], ...req.body, id: req.params.id };
    writeDB(data);
    res.json(data.notes[index]);
});

app.delete('/api/notes/:id', (req, res) => {
    const data = readDB();
    data.notes = data.notes.filter(n => n.id !== req.params.id);
    writeDB(data);
    res.json({ success: true });
});

// ========== EVENTS ==========
app.get('/api/events', (req, res) => {
    const data = readDB();
    res.json(data.events || []);
});

app.post('/api/events', (req, res) => {
    const data = readDB();
    const event = {
        id: Date.now().toString(36) + Math.random().toString(36).substr(2, 6),
        title: req.body.title,
        date: req.body.date,
        category: req.body.category || 'default',
        createdAt: new Date().toISOString()
    };
    data.events = data.events || [];
    data.events.push(event);
    writeDB(data);
    res.json(event);
});

app.put('/api/events/:id', (req, res) => {
    const data = readDB();
    const index = data.events.findIndex(e => e.id === req.params.id);
    if (index === -1) return res.status(404).json({ error: 'Not found' });
    
    data.events[index] = { ...data.events[index], ...req.body, id: req.params.id };
    writeDB(data);
    res.json(data.events[index]);
});

app.delete('/api/events/:id', (req, res) => {
    const data = readDB();
    data.events = data.events.filter(e => e.id !== req.params.id);
    writeDB(data);
    res.json({ success: true });
});

// ==================== START SERVER ====================
app.listen(PORT, () => {
    console.log(`\n🚀 Schedule App running at http://localhost:${PORT}`);
    console.log(`📁 Database file: ${DB_FILE}\n`);
});
