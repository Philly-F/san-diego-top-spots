// use jQuery to get the data from the JSON file
$.getJSON("data.json", function (data) {

  // go through each top spot in the data
  for (let i = 0; i < data.length; i++) {

    // save one top spot into a variable
    let spot = data[i];

    // get the name from the current spot
    let name = spot.name;

    // get the description from the current spot
    let description = spot.description;

    // get the latitude and longitude from the location array
    let latitude = spot.location[0];
    let longitude = spot.location[1];

    // build a Google Maps link using latitude and longitude
    let link = "https://www.google.com/maps?q=" + latitude + "," + longitude;

    // create one table row with the data
    let tableRow =
      "<tr>" +
      "<td>" + name + "</td>" +
      "<td>" + description + "</td>" +
      "<td><a href='" + link + "' target='_blank'>Open in Google Maps</a></td>" +
      "</tr>";

    // add the row to the table body in the HTML
    $("#table-body").append(tableRow);
  }
});