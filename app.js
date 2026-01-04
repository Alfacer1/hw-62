const express = require('express');
const app = express();
const logger = require('./middlewares/logger');
const userRoutes = require('./routes/userRoutes');
const articleRoutes = require('./routes/articleRoutes');
const path = require('path');

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', logger, (req, res) => {
    res.send('Get root route');
});

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use('/users', userRoutes);
app.use('/articles', articleRoutes);

app.listen(3000, () => console.log('Server running on port 3000'));