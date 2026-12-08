# Updates Made in the Last Commit
### Elizabeth Moniz

## Updated client/database/server.js

Added CORS compatability to combat the fetch() errors occuring when run in the browser.

## Updated server/src/socket/lobbyManager.js

Created a function getRoomRandomCategories() that matches the logic in database/categories.js but is now locally defined so it can be called per room creation.

Updated socket.on('start_game'...) element to call the new categories function so a single set of randomly generated categories can be accessed and consistent across all players in the lobby.

## Updated App.jsx

The segment that prints out Gameplay screen now includes a map of the categories that have been generated at the same time the room info is for universal player opportunity.
