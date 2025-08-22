

const data=JSON.parse( senddata );



mapboxgl.accessToken = mapToken;
    const map = new mapboxgl.Map({
        container: 'map', // container ID
        style:"mapbox://styles/mapbox/satellite-streets-v12",
        center: (data.geometry.coordinates), // starting position [lng, lat]. Note that lat must be set between -90 and 90
        zoom: 9 // starting zoom
    });
   
     const marker = new mapboxgl.Marker({ color: 'red'})
        .setLngLat((data.geometry.coordinates))
        .setPopup(
            new mapboxgl.Popup({offset: 25})
        .setHTML(`<h4>${(data.location)}</h4>
        <p>Exact location provided after booking</p>`)
        )
        .addTo(map);
