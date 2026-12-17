# MEDP33100 - Final Project: Public Archive

## Team members

- Rubi Perez Guzman
- Jin Wang

## Live Demo

- Include a link to the live version of the project hosted on Render.
- https://dream-diary-zugf.onrender.com/

## Project Overview

- Briefly describe the project and its purpose.

Dream Diary is an interactive, anonymous online archive where people can share and explore their dreams. The purpose of the project is to create a space where visitors can document their dreams and discover experiences shared by others.

Visitors can submit a dream by providing a title, description, mood and category. Submitted dreams are stored in a MongoDB database and displayed in the public archive, allowing visitors to explore the different experiences shared by the community.

The website also includes interactive elements such as mood and category filters, dream randomizer, a tutorial screen and background music to create an immersive experience.

## Endpoints

- List all the endpoints of the API in this project with a brief description of what each endpoint does.

The project uses an Express API to communicate with the MongoDB database.
"GET /entries" - Retrieves all submitted dreams from the database.
"POST / entries" - Receives a new dream submission and saves it to the database.

## Technologies Used

- List the technologies and tools used in the project:
   - **Languages**: HTML, CSS, JavaScript, Handlebars(hbs)
   - **Backend**: Node.js, Express.js
   - **Database**: MongoDB Atlas
   - **Deployment** Render

## Credits

- List any third-party assets used in the project (e.g., sound effects, images, fonts) and provide proper attribution.
- Acknowledge any resources, tutorials, or references you used to help complete the project.

- Class notes
- Pixabay for background music
- Pintrest for background image
- [Shooting Stars Animation](https://codepen.io/delroyprithvi/pen/LYyJROR)
- [Glow Effect](https://cssbud.com/css-generator/css-glow-generator/)

## Future Enhancements

- List any features you would’ve liked to add if given more time

- Search bar for improved filtering
- Update entries model to have dates for when entry is created
- Add more categories and moods for further customization
