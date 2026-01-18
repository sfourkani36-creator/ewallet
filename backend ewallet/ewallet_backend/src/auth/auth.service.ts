import { Body, Injectable, } from '@nestjs/common';
import * as path from 'path';
import { readFile } from 'fs/promises';

@Injectable()
export class AuthService {

    async login( @Body() userInfo:any) {   
   const file=path.join(process.cwd(),'..','Model','data.json');
   const data=await readFile(file,'utf-8');
   const parsedData=JSON.parse(data);
    const foundUser=parsedData.find((u:any)=>u.email===userInfo.email && u.password===userInfo.password);
    if(foundUser){
        return {message:'Login successful',user:foundUser};
    }else{
        return {message:'Invalid email or password'};
    }

}
}
