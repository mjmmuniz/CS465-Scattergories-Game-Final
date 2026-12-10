# Running the test file

Run this if you have not already to set up the concurrent servers:
```
npm install --save-dev concurrency
```

Run the following commands to test the category pulling logic:
```
npm run all
node testCategories.mjs
```
You should see either errors for where it goes wrong, or a success line and example categories pulled from the database.
