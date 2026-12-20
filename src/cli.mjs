#!/usr/bin/env node
import fs from 'node:fs';import path from 'node:path';import {spawnSync} from 'node:child_process';import {loadJob,plan,verify,validateArtifact} from './core.mjs';
const [cmd,arg,...rest]=process.argv.slice(2);
try{let result;if(cmd==='doctor'){result={node:process.version};for(const name of ['ffmpeg','ffprobe']){const p=spawnSync(name,['-version'],{encoding:'utf8',timeout:5000});result[name]=p.status===0?p.stdout.split(/\r?\n/)[0]:'unavailable';}}
else if(cmd==='plan'&&arg)result=plan(loadJob(arg));else if(cmd==='verify'&&arg){result=verify(loadJob(arg));if(result.some(x=>!x.ok))process.exitCode=1;}
else if(cmd==='check'&&arg){const options=rest[0]?JSON.parse(fs.readFileSync(rest[0],'utf8')):{};result=validateArtifact(path.resolve(arg),options);}
else{console.error('Usage: node src/cli.mjs doctor | plan JOB.json | verify JOB.json | check FILE [EXPECT.json]');process.exitCode=2;}
if(result)console.log(JSON.stringify(result,null,2));}catch(e){console.error(`gpu-animation: ${e.message}`);process.exitCode=1;}
