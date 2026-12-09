async function searchShows() {

    const query = document.getElementById('showQuery').value.trim();
    const res = await fetch('/api/shows?q=' + encodeURIComponent(query));
    const data = await res.json();


    const resultsDiv = document.getElementById('searchResults');
    resultsDiv.innerHTML = '';

    data.forEach((item) => {
        const show = item.show;

        const div = document.createElement('div');

        div.innerHTML =

        '<p><strong>' + show.name + '</strong> (ID: ' + show.id + ') ' +

        '<button onclick="addToWatchlist(' + show.id + ', \'' + show.name.replace(/'/g, "\\'") + '\')">Add to Watchlist</button></p>';

        resultsDiv.appendChild(div);

    });

}



async function addToWatchlist(tvmazeId, showTitle) {


  await fetch('/watchlist', {
    method: 'POST',


    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({


      tvmaze_id: tvmazeId,
      show_title: showTitle,

      watch_status: 'Plan to Watch'
    })
  });


Swal.fire({
  icon: 'success',

  title: 'Added to Watchlist!',
  timer: 1400,

  showConfirmButton: false
});



  loadWatchlist();
}

async function loadWatchlist() {
  const res = await fetch('/watchlist');


  const items = await res.json();
  
  document.getElementById('todayDate').textContent = 'Updated: ' + dayjs().format('MMM D, YYYY');

  const listDiv = document.getElementById('watchlistItems');

  listDiv.innerHTML = '';

  items.forEach((row) => {
    const p = document.createElement('p');


    p.textContent = row.show_title + ' — ' + row.watch_status;


    listDiv.appendChild(p);
  });
}

window.addEventListener('DOMContentLoaded', loadWatchlist);



