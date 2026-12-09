# Running the Servers

## 1. Navigate to the /client folder

## 2. Run dependencies command
Run the following to make sure you have the right packages:
```
npm install --save-dev concurrency
```

## 3. Run command to start all servers
Running the following will kickstart the local server (http://localhost:5173/), the database connection server, and the vite server
```
npm run all
```
It will take a moment to get them all started.
You should see each running as 0, 1, and 2 processes.
All responsive logs will still be recorded in that terminal.

Once you see the following trio, you can run the website and test successfully.
```
Local: http://localhost:5173/
server running on http://127.0.0.1:3001
Server running on port 3000
```
