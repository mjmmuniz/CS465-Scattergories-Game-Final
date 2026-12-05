# Updates Made
### Elizabeth Moniz

## New Script for Running the Server

The ```client/package.json``` file can now concurrently run all the local server connections. See the README.md in that directory for instructions on how to run it

## New Test file for Pulling Categories

The ```client/database/testCategories.mjs``` file is a newer file testing the pulling of files. There are instructions to run it in that README file. 
It is similar to roundtest.js but has more sophisticated error handling. 
I've been able to work it but cannot seem to get it to connect to App.jsx just yet.

## Updated File Types
Some of the previous .js files have been updated to .mjs files to accommodate the type: module script in the package.json file.

## Updated code in App.jsx
This is the area I've been working most and am having trouble. 
I have added a useEffect portion to connect the elements to the working database connection files, but it seems there is a lack of connection somewhere somehow. 
I've tried a whole bunch of small troubleshooting things to ensure the database connection was not at fault. 
I've ultimately found, in this latest version, that there is just an empty array being passed between the files somehow, maybe in the function call or connection to the function. 
