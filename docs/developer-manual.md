# Developer Manual

This guide could be help us to sets up , run , test, & update the **Movie and Tv show discovery Hub** locally or can be vercel.

## 1 . Installation & dependecies 

1. Clone of the respository & open project folder.
2. Make sure Node.js installed, than install the dependecies form 'package.json':


```bash

npm install
```


By create a '.env' file of project root with folder my Supabse credentials:


```env

SUPABASE_URL=https://lygydtsqwuccxjvcgzvx.supabase.co
SUPABASE_KEY=sb_publishable_ZdD4puGOk73Qx5c6Z8efKw_t1f4sH7p
```


crate a watchlist for table supabase with columns 'tvmaze_id', 'show_title', and 'watch_status'.

**Local:** run 'npm start' or doing 'node index.js' port '3000'. the main app is at "http://localhost:3000/Shows.html".

**Vercel:** deploy with vercel.json & add 'Supabase_url and supabse key for verel enviroment variables.