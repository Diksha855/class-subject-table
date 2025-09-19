import http from 'http';
import fs from 'fs/promises';
import path from 'path';
import url, { fileURLToPath } from 'url'

const PORT = 3035;

const fifthSubs =[
    {"fid":1 , "sub":"Maths" , "desc":"Develops problem-solving skills through numbers, formulas, and logical reasoning."},
    {"fid":2 , "sub":"English" , "desc":"Enhances reading, writing, and communication skills in the English language."},
    {"fid":3 , "sub":"Science" , "desc":"Explores the natural world through biology, physics, and chemistry concepts."},
    {"fid":4 , "sub":"EVS" , "desc":"Teaches awareness of the environment, nature, and basic social science topics."},
    {"fid":5 , "sub":"Computer" , "desc":"Introduces computing basics, digital tools, and fundamental programming concepts."}
];
const sixthSubs =[
    {"sid":1, "subj":"Geography" , "desc":"Studies Earth’s landscapes, climates, and how people interact with their environment."},
    {"sid":2, "subj":"History" , "desc":"Explores past events, civilizations, and how they shaped the present."},
    {"sid":3, "subj":"Marathi" , "desc":"Builds proficiency in the Marathi language, including grammar, reading, and writing."},
    {"sid":4, "subj":"Social Science" , "desc":"Covers society, governance, economics, and civic responsibilities."},
    {"sid":5, "subj":"Sanskrit" , "desc":"Introduces the classical language of ancient India, focusing on vocabulary and grammar."}
];

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);



const server = http.createServer(async(req, res) =>{

    const parsedurl = url.parse(req.url, 'true');
    const pathname = parsedurl.pathname;

if(pathname === '/' && req.method === 'GET'  ){

    const filepath = path.join(__dirname,'public','index.html');

    try{
        const data = await fs.readFile(filepath , 'utf-8');
        res.writeHead(200,{'Content-Type' : 'text/html'});
        res.end(data);

    }catch(error){
        res.writeHead(500,{'Content-Type' : 'text/html'})
        res.end(error);
    }

}else if(req.url === '/api/fifthSubs' && req.method === 'GET'){
        res.writeHead(200,{'Content-Type' : 'application/json'});
        res.write(JSON.stringify(fifthSubs));
        res.end();

    }else if(req.url === '/api/sixthSubs' && req.method === 'GET'){
        res.writeHead(200,{'Content-Type' : 'application/json'});
        res.write(JSON.stringify(sixthSubs));
        res.end();
        
    }else{
        res.writeHead(404,{'Content-Type' : 'application/json'});
        res.write(JSON.stringify({message: 'Subjects Data Not Found'}));
        res.end();
    }
});


server.listen(PORT , () =>{
    console.log(`Server running on http://localhost:${PORT}`)
});