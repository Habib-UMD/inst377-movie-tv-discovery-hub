# Movie and Tv show Discovery Hub

## Description

INST-377 web application that could be let users search for Tv show through a node.js/ Express backend powered the TVmaze APi & save shows to be persistent watchlist backed by Supabse.

## Target Browsers
**Desktop** Googel Chrome, Edge on Windows
**Mobile:** Safari

## Feature
-Multiple pages navigation of across Home (home.html), About (About.html) & watchlist and shows(Shows.html)

-LiveTv show search of powered by TVmaze API.

- add shows to Supabse watchlist (POST & GET endpoints) with sweetAlert 2 feedback of alerts.

- Dynamic "Updated " date display formatting with day.js

- Basic layout & colors in (style.css)

## Tech Stack

**Frontend:** HTML CSS, JavaScript, SweetAlert2 , Day.js

**Backend:** Node.js, of Express (index.js)

**Database and API:** Supabase, TvMaze API

**Hosting:** Vercel (vercel.json)



# Developer Manual

This could be guide for helps another developer to set up run, test, & update this project locally or on vercel.

## Setup and installation

Clone the respository and install of dependecies:

## Running Tests

to be test app of locally:
start of server (node index.js)
open (http://localhost:3000/Shows.html)

```bash npm install
```

```env
SUPABASE_URL=your_supabase_project_url
SUPABASE_KEY=your_supabase_publishable_key
