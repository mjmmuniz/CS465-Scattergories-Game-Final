###Gameplay Elements - Updates & Additions made
##New File: Gameplay.jsx
I added a new client/src/views file to handle the gameplay elements. This allows the players to view the game round on a new page, where they are shown the categories and the letter to play with. These have themed elements for styling later.
The text boxes are simple inputs, and there is a button to submit all the answers once a player completes it. 
There's a new socket element to handle the submission of answers to the player's element so it can be saved for voting.

##Updated App.jsx
I edited this file to integrate the new view, adding a segment that changes the room phase to gameplay once the players are able to start the round. It also required importing the new Gameplay.jsx file.
I also added a commented-out segment to change the view to voting once that gets integrated as well.

##Updated roomManager.js, lobbyManager.js
I modified the roomManager.js file and lobbyManager.js file so that each ```const player``` object and the ```players``` object now also has ```answers: {}``` to store the round's responses for voting on later.
I also included a boolean type to keep track of who has submitted their answers so the game can progress once everyone has submitted or time is up.

##New File: Styling
New file ```gameplay.css``` was added to the client/src/styles folder to match the gameplay screen to the rest of the project's aesthetic.
