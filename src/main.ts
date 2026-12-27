import "./style.css";
import { startInterstella2D } from "./game2d";
import { startInterstella2D as startInterstellaAction2D } from "./platformer2d";
const loader=document.getElementById("initial-loader");
try{startInterstellaAction2D();loader?.remove();}catch(error){const message=error instanceof Error?error.message:String(error);document.body.innerHTML='<main class="fatal"><h1>INTERSTELLA SYSTEM FAILURE</h1><p>'+message.replace(/[<>]/g,"")+'</p><button onclick="location.reload()">RETRY</button></main>';}