# MEDP33100 - Final Project: Public Archive

## Team members

- Rubi Perez Guzman
- Jin Wang

## Live Demo

- https://dream-diary-zugf.onrender.com/

## Project Overview

Dream Diary is an interactive, anonymous online archive where people can share and explore their dreams. The purpose of the project is to create a space where visitors can document their dreams and discover experiences shared by others.

Visitors can submit a dream by providing a title, description, mood and category. Submitted dreams are stored in a MongoDB database and displayed in the public archive, allowing visitors to explore the different experiences shared by the community.

The website also includes interactive elements such as mood and category filters, dream randomizer, a tutorial screen and background music to create an immersive experience.

## Endpoints

This project uses an Express API to communicate with the MongoDB database.
"GET/entries" - Retrieves all submitted dreams from the MongoDB database and displays them in the public archive.
"POST/ entries" - Receives a new dream submission, validates the information and saves the new entry to the MongoDB database.

## Technologies Used

   - **Languages**: HTML, CSS, JavaScript,
   - **Templating**: Handlebars (hbs)
   - **Backend**: Node.js, Express.js
   - **Database**: MongoDB Atlas
   - **Hosting** Render

## Credits

- Class notes
- Pixabay for background music
- Pinterest for background image
- [Shooting Stars Animation](https://codepen.io/delroyprithvi/pen/LYyJROR)
- [Glow Effect](https://cssbud.com/css-generator/css-glow-generator/)

## Future Enhancements

- Search bar for improved filtering
- Introduce a daily featured dream that changes every 24 hours, allowing visitors to discover a different anonymous submission each day
- Allow visitors to react or to comment on dreams using simple responses, such as "relatable" or "interesting," without compromising the anonymous nature of the archive.

