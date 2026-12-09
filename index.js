const express = require('express');
const bodyParser = require('body-parser');
const supabaseClient = require('@supabase/supabase-js');
const dotenv = require('dotenv');

const app = express();
const port = 3000;
dotenv.config();

app.use(bodyParser.json());
app.use(express.static(__dirname + '/public'));

// Initialize Supabase Client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = supabaseClient.createClient(supabaseUrl, supabaseKey);


app.get('/', (req, res) => {
  res.sendFile('public/home.html', { root: __dirname });
});

app.get('/watchlist', async (req, res) => {
  console.log('Attempting to get all Watchlist items');

  const { data, error } = await supabase.from('watchlist').select();

  if (error) {
    console.log(`Error: ${JSON.stringify(error)}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when attempting to retrieve your data',
    });
  } else {
    console.log(`Recieved Data: ${JSON.stringify(data)}`);
    res.json(data);
  }
});

app.post('/watchlist', async (req, res) => {
  console.log('Attempting to add Watchlist item');
  console.log(`Request: ${JSON.stringify(req.body)}`);

  const tvmazeId = Number(req.body.tvmaze_id);
  const showTitle = req.body.show_title;
  const watchStatus = req.body.watch_status;

  if (!Number.isInteger(tvmazeId) || tvmazeId <= 0 || !showTitle || !watchStatus) {
    console.log(`Invalid watchlist input: ${JSON.stringify(req.body)}`);
    res.statusCode = 400;
    res.json({
      message: 'Please provide a valid tvmaze_id, show_title, and watch_status',
    });
    return;
  }

  const { data, error } = await supabase
    .from('watchlist')
    .insert([
      {
        tvmaze_id: tvmazeId,
        show_title: showTitle,
        watch_status: watchStatus,
      },
    ])
    .select();

  if (error) {
    console.log(`Error: ${JSON.stringify(error)}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when attempting to save your data',
    });
  } else {
    console.log(`Saved Data: ${JSON.stringify(data)}`);
    res.json(data);
  }
});

app.get('/api/shows', async (req, res) => {
  const query = (req.query.q || '').trim();
  console.log(`Attempting to get shows from TVMaze for query: ${query}`);

  if (!query) {
    res.statusCode = 400;
    res.json({
      message: 'Please provide a search query ?q=',
    });
    return;
  }

  try {
    const response = await fetch(
      `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(query)}`
    );

    if (!response.ok) {
      console.log(`Error: TVMaze returned status ${response.status}`);
      res.statusCode = 502;
      res.json({
        message: 'An error occurred when attempting to fetch shows from TVMaze',
      });
      return;
    }

    const data = await response.json();
    console.log(`Recieved Data: ${JSON.stringify(data)}`);
    res.json(data);
  } catch (err) {
    console.log(`Error: ${JSON.stringify(err)}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when attempting to retrieve show data',
    });
  }
});

app.listen(port, () => {
  console.log(`App is available on port: ${port}`);
});