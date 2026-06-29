const http = require("http");
const fs = require("fs");
const url = require("url");

const noteServer = http.createServer((req, res) => {

if(req.url === "/favicon.ico") return res.end();
const log = `${Date.now()}: ${req.url} \n`
fs.appendFile("log.txt", log, (err) => {
        if(err) console.log(err);
            else{
                console.log("Log details added");
            } 
        });

const myUrl = url.parse(req.url, true);
        switch(myUrl.pathname){

            case '/':
                res.end(` Welcome to Notes API 
                        Available Routes:
                        1. Add a note:
                          /addnotes?addnotes=your_note_here

                        2. Read all notes:
                           /read

                        3. Delete all notes:
                          /deleteAll

                        Example:
                        http://localhost:2006/addnotes?addnotes=study

                        Made with pure Node.js`);
                break;

            case '/addnotes':
                if(!myUrl.query.addnotes) {
                 return res.end("Error: Please provide a note.");
                }
            fs.appendFile("notes.txt", myUrl.query.addnotes + "\n", (err) => {
                if(err) res.end("Error! Notes could not be saved.");
                    else
                    res.end("Notes have been saved successfully!");
            });
                break;

            case '/read':
            fs.readFile("notes.txt", "utf-8", (err, data) => {
                if(err) console.log("Notes could not be fetched");
                else
                    res.end(data);
            });
            break;

            case '/delete':
                fs.readFile("notes.txt", "utf-8", (err, data) => {
                    const notes = data.split("\n");
                    const filtered = notes.filter(note => note !== myUrl.query.delete);
                    const updated = filtered.join("\n");
                    fs.writeFile("notes.txt", updated, (err) => {
                        res.end("Notes deleted!");
                    });
                });
                break;

            case '/deleteAll':
                fs.unlink("notes.txt", (err) => {
                    if(err) res.end("Error deleting the file");
                    else
                        res.end("File deleted successfully!");
                });
                break;
                
            default:
                res.end("404 Page Not Found");
}
});
noteServer.listen(2006, () =>
console.log("Server started successfully!!"));